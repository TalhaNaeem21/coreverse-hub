import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Sparkles,
  Users,
  X,
} from "lucide-react";

import classroomVideo from "@/assets/classroom-bg.mp4.asset.json";
import { CLASS_TIMINGS, CONTACT, courses } from "@/lib/courses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Tech Developers | Career-Ready Tech Courses in Mian Channu" },
      {
        name: "description",
        content:
          "Learn AI Prompt Engineering, Web Development, Cloud Computing, Programming, App Development, Cisco Networking and Office Management at Global Tech Developers, Mian Channu.",
      },
      {
        property: "og:title",
        content: "Global Tech Developers | Master the tools that shape the digital world",
      },
      {
        property: "og:description",
        content:
          "Seven career-focused tech courses with hands-on labs, evening batches and job-ready projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "Courses", href: "#courses" },
  { label: "Timings", href: "#timings" },
  { label: "Contact", href: "#contact" },
];

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-navy">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={classroomVideo.url}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-navy/80"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in oklab, var(--color-navy) 78%, transparent), color-mix(in oklab, var(--color-navy) 92%, transparent))",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/25 bg-navy-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy-foreground">
          <GraduationCap className="h-4 w-4" aria-hidden="true" /> Mian Channu, Punjab
        </span>

        <h1 className="text-3d mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
          Global Tech Developers
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base text-navy-foreground/85 sm:text-lg">
          Master the tools that shape the digital world. We bridge the gap between classroom
          education and high-paying tech jobs with hands-on training, real projects and mentors who
          work in the field.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#courses"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          >
            Browse Courses <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          <a
            href="#enroll"
            className="inline-flex items-center gap-2 rounded-xl border border-navy-foreground/40 px-7 py-3.5 text-base font-semibold text-navy-foreground transition-colors hover:bg-navy-foreground/10"
          >
            Secure Your Seat
          </a>
        </div>

        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { k: "7", v: "Career courses" },
            { k: "3", v: "Daily batches" },
            { k: "100%", v: "Hands-on labs" },
            { k: "7", v: "Days a week" },
          ].map((s) => (
            <div
              key={s.v}
              className="rounded-xl border border-navy-foreground/15 bg-navy-foreground/5 px-4 py-4"
            >
              <dt className="font-display text-2xl font-bold text-primary">{s.k}</dt>
              <dd className="mt-1 text-xs text-navy-foreground/75">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Our programs</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
            Courses we provide
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Pick a track, learn by building, and walk out with skills employers pay for.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const Icon = course.icon;
            return (
              <article
                key={course.slug}
                className="card-3d flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-navy">
                  <img
                    src={course.image}
                    alt={`${course.title} course illustration`}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-md">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-navy">
                    {course.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy">
                    {course.emoji} {course.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {course.short}
                  </p>

                  <ul className="mt-4 space-y-1.5">
                    {course.skills.slice(0, 4).map((skill) => (
                      <li key={skill} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                        {skill}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/courses/$slug"
                    params={{ slug: course.slug }}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    Enroll Now <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Timings() {
  return (
    <section id="timings" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Class timings</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
            Three batches, every day of the week
          </h2>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {CLASS_TIMINGS.map((t) => (
            <div
              key={t.label}
              className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
            >
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-navy text-navy-foreground">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">{t.label}</p>
              <p className="mt-1 font-display text-xl font-bold text-navy">{t.time}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.days}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { Nav };

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Courses />
        <Timings />
        <EnrollForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
