import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Clock, Loader2, Mail, MapPin, Menu, Phone, Search, Sparkles, Users, X } from "lucide-react";
import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";
import { CONTACT, courses } from "@/lib/courses";

const enrollSchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(255),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  course: z.string().trim().min(1, "Please select a course").max(100),
});

const navLinks = [
  { label: "Courses", href: "/#courses" },
  { label: "Timings", href: "/#timings" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = query.trim()
    ? courses.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3"
      >
        <Link to="/" className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-navy font-display text-sm font-bold text-navy-foreground">
            GT
          </span>
          <span className="truncate font-display text-base font-bold text-navy sm:text-lg">
            Global Tech <span className="text-primary">Developers</span>
          </span>
        </Link>

        <div className="relative hidden flex-1 px-6 lg:block">
          <label className="relative block w-full max-w-sm">
            <span className="sr-only">Search courses</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses…"
              className="w-full rounded-lg border border-border bg-surface py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
          {results.length > 0 && (
            <ul className="absolute left-6 top-full z-50 mt-2 w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card shadow-lg">
              {results.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/courses/$slug"
                    params={{ slug: c.slug }}
                    onClick={() => setQuery("")}
                    className="block px-4 py-2 text-sm hover:bg-surface hover:text-primary"
                  >
                    {c.emoji} {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
          <a
            href="/#enroll"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4" />
            Enroll Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-navy lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-surface px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/#enroll"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function EnrollForm({ defaultCourse }: { defaultCourse?: string }) {
  const [sent, setSent] = useState(false);
  const [course, setCourse] = useState(defaultCourse ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    const parsed = enrollSchema.safeParse({
      full_name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      course,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form and try again.");
      return;
    }

    setSubmitting(true);
    try {
      const { data: userRow, error: userError } = await supabase
        .from("users")
        .upsert(
          {
            full_name: parsed.data.full_name,
            email: parsed.data.email,
            phone: parsed.data.phone,
          },
          { onConflict: "email" }
        )
        .select("id")
        .single();
      if (userError || !userRow) throw userError ?? new Error("Could not save your details");

      const { error: enrollError } = await supabase
        .from("enrollments")
        .insert({ user_id: userRow.id, course: parsed.data.course });
      if (enrollError) throw enrollError;

      form.reset();
      setSent(true);
    } catch {
      setError("Something went wrong while saving your application. Please try again or WhatsApp us.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="enroll" className="bg-background py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Admissions open</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
            Secure Your Seat Today
          </h2>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Seats per batch are limited so every student gets machine time and mentor attention.
            Share your details and our admissions team will call you the same day.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Free counselling session before you pay",
              "Practical labs from week one",
              "Certificate on completion",
              "Job & freelance guidance",
            ].map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-border bg-card p-6 shadow-lg sm:p-8"
        >
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-medium text-navy">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-navy">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="phone" className="text-sm font-medium text-navy">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label htmlFor="course" className="text-sm font-medium text-navy">
                Select Course
              </label>
              <select
                id="course"
                name="course"
                required
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Choose a course…</option>
                {courses.map((c) => (
                  <option key={c.slug} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-semibold text-primary-foreground shadow-md transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {submitting ? "Submitting…" : "Submit Application"}
          </button>

          {error && (
            <p role="alert" className="mt-4 text-center text-sm text-destructive">
              {error}
            </p>
          )}
          <p aria-live="polite" className="mt-4 text-center text-sm text-success">
            {sent && !error
              ? "Application received — we'll call you shortly. You can also WhatsApp us now."
              : ""}
          </p>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Prefer to talk first? Call {CONTACT.phone}
          </p>
        </form>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Visit us</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">
            Walk into the campus or message us — our admissions team replies the same day.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="space-y-4">
            {[
              {
                icon: MapPin,
                label: "Campus address",
                value: CONTACT.address,
                href: "https://www.google.com/maps/search/?api=1&query=Mian+Channu+58000+District+Khanewal",
              },
              {
                icon: Phone,
                label: "Phone / WhatsApp",
                value: CONTACT.phone,
                href: CONTACT.phoneHref,
              },
              { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
              {
                icon: Clock,
                label: "Class timings",
                value: "6–7 PM · 7–8 PM · 1–2 PM, Monday to Sunday",
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy text-navy-foreground">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block font-medium text-navy hover:text-primary">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-navy">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={CONTACT.whatsapp}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Message us on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <iframe
              title="Global Tech Developers location — Mian Channu, District Khanewal"
              src="https://www.google.com/maps?q=Mian%20Channu%2C%2058000%2C%20District%20Khanewal&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 lg:h-full lg:min-h-[460px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">
            Global Tech <span className="text-primary">Developers</span>
          </p>
          <p className="mt-2 text-sm text-navy-foreground/70">
            Master the tools that shape the digital world.
          </p>
        </div>
        <nav aria-label="Courses" className="text-sm">
          <p className="font-semibold">Courses</p>
          <ul className="mt-2 space-y-1 text-navy-foreground/70">
            {courses.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/courses/$slug"
                  params={{ slug: c.slug }}
                  className="hover:text-primary"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-semibold">Contact</p>
          <ul className="mt-2 space-y-1 text-navy-foreground/70">
            <li>{CONTACT.address}</li>
            <li>
              <a href={CONTACT.phoneHref} className="hover:text-primary">
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/15 py-4 text-center text-xs text-navy-foreground/60">
        © {new Date().getFullYear()} Global Tech Developers. All rights reserved.
      </div>
    </footer>
  );
}

