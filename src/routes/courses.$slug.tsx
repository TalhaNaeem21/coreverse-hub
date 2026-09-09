import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles, Target } from "lucide-react";

import { CLASS_TIMINGS, CONTACT, courses, getCourse } from "@/lib/courses";
import { Contact, EnrollForm, Footer, Nav } from "@/components/site";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Course not found | Global Tech Developers" }, { name: "robots", content: "noindex" }],
      };
    }
    const { course } = loaderData;
    const title = `${course.title} Course | Global Tech Developers`;
    return {
      meta: [
        { title },
        { name: "description", content: course.short },
        { property: "og:title", content: title },
        { property: "og:description", content: course.short },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CourseDetail,
});

function CourseDetail() {
  const { course } = Route.useLoaderData();
  const Icon = course.icon;
  const others = courses.filter((c) => c.slug !== course.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <section className="bg-navy text-navy-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm text-navy-foreground/70 hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All courses
              </Link>

              <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-primary-foreground">
                <Icon className="h-4 w-4" aria-hidden="true" /> {course.duration} course
              </span>

              <h1 className="mt-5 font-display text-3xl font-bold leading-tight sm:text-5xl">
                {course.emoji} {course.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-foreground/85">
                {course.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#enroll"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  Enroll Now <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT.whatsapp}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy-foreground/40 px-7 py-3.5 text-base font-semibold text-navy-foreground hover:bg-navy-foreground/10"
                >
                  Ask a question
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy-foreground/15">
              <img
                src={course.image}
                alt={`${course.title} course illustration`}
                width={1024}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-display text-xl font-bold text-navy">Key skills you gain</h2>
            <ul className="mt-4 space-y-2.5">
              {course.skills.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Target className="h-5 w-5 text-primary" aria-hidden="true" /> Career impact
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{course.careers}</p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-2 text-sm font-medium text-navy">
              <Clock className="h-4 w-4 text-primary" aria-hidden="true" /> Duration:{" "}
              {course.duration}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden="true" /> Inside the program
            </h2>
            <ul className="mt-4 space-y-2.5">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Batches</p>
              <ul className="mt-2 space-y-1 text-sm text-navy">
                {CLASS_TIMINGS.map((t) => (
                  <li key={t.label}>
                    {t.time} · {t.days}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-surface py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className="font-display text-2xl font-bold text-navy">Other courses</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {others.map((c) => (
                <Link
                  key={c.slug}
                  to="/courses/$slug"
                  params={{ slug: c.slug }}
                  className="card-3d rounded-2xl border border-border bg-card p-5"
                >
                  <p className="font-display text-base font-bold text-navy">
                    {c.emoji} {c.title}
                  </p>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{c.short}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    View course <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <EnrollForm defaultCourse={course.title} />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
