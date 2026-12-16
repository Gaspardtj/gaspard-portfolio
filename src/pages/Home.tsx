import { ArrowRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { Link } from "react-router";
import Button from "../components/ui/Button";
import ProjectCard from "../components/ui/ProjectCard";
import SectionHeading from "../components/ui/SectionHeadings";
import { images } from "../data/images";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { experiences } from "../data/experience";

const stats = [
  { value: "2", label: "Production client websites launched" },
  { value: "~70%", label: "Of SELIT.africa repository commits" },
  { value: "200+", label: "Students trained in digital skills" },
  { value: "4", label: "Languages spoken" },
];

const stackStrip = [
  "Python",
  "Django REST",
  "TypeScript",
  "React",
  "Kotlin",
  "Jetpack Compose",
  "PostgreSQL",
  "Docker",
];

export default function Home() {
  const dailyNotes = projects.find((p) => p.id === "dailynotes")!;
  const featured = projects.filter((p) => p.featured && p.id !== "dailynotes");
  const selit = experiences.find((e) => e.id === "selit")!;

  return (
    <div className="space-y-28">
      {/* HERO */}
      <section className="relative">
        <div className="dot-grid pointer-events-none absolute -inset-x-6 -top-14 bottom-0 -z-10 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]" />

        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="rise rise-1 text-5xl font-extrabold leading-[1.04] text-ink sm:text-6xl lg:text-7xl">
              {profile.firstName}
              <br />
              <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
                {profile.lastName}
              </span>
            </h1>

            <p className="rise rise-2 mt-5 font-display text-xl font-semibold text-slate-700 md:text-2xl">
              {profile.title} · {profile.subtitle}
            </p>

            <p className="rise rise-2 mt-5 max-w-xl text-lg leading-8 text-slate-600">
              {profile.bio}
            </p>

            <div className="rise rise-3 mt-8 flex flex-wrap gap-3">
              <Button to="/projects">
                See my work <ArrowRight size={17} />
              </Button>
              <Button href={profile.resumeUrl} variant="secondary" download>
                Download resume <Download size={17} />
              </Button>
            </div>

            <p className="rise rise-3 mt-6 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} className="text-brand-600" />
              {profile.location}
            </p>
          </div>

          <div className="rise rise-2 relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.5rem] bg-gradient-to-br from-brand-200 via-sky-100 to-emerald-100" />
            <img
              src={images.profile}
              alt={profile.name}
              fetchPriority="high"
              className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[center_20%] shadow-xl shadow-slate-300/60"
            />
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:-left-8">
              <p className="text-xs text-slate-500">Most recently</p>
              <p className="text-sm font-semibold text-ink">
                Freelance sites for CTAYO & Hope Band
              </p>
            </div>
          </div>
        </div>

        {/* Stack strip */}
        <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-slate-200 py-5">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Works with
          </span>
          {stackStrip.map((s) => (
            <span key={s} className="font-display text-sm font-semibold text-slate-600">
              {s}
            </span>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-6"
          >
            <p className="font-display text-4xl font-extrabold text-ink">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* LATEST EXPERIENCE */}
      <section>
        <SectionHeading
          eyebrow="Latest experience"
          title="Shipping a marketplace for Kyangwali"
          description="My internship at SELIT.africa, where I co-led technical delivery of a bilingual marketplace for refugee and host communities."
        />

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
          <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col justify-between gap-8 bg-gradient-to-br from-indigo-50 via-white to-orange-50 p-8 md:p-10">
              <div>
                <img
                  src={selit.logo}
                  alt="SELIT.africa"
                  className="h-10 w-auto"
                />
                <p className="mt-6 font-display text-2xl font-bold text-ink">
                  {selit.role}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {selit.period} · {selit.location}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {selit.stack?.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 md:p-10">
              <ul className="space-y-4">
                {selit.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-7 text-slate-700">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="https://selit.africa" variant="dark" size="sm">
                  Visit selit.africa <ArrowUpRight size={15} />
                </Button>
                <Button to="/experience" variant="secondary" size="sm">
                  Full experience <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected work"
            title="Things I've built"
            description="An Android app you can install today, a live marketplace, two live client websites and a tool for pharmacy owners."
          />
          <div className="mb-10">
            <Button to="/projects" variant="secondary" size="sm">
              All projects <ArrowUpRight size={15} />
            </Button>
          </div>
        </div>

        <ProjectCard project={dailyNotes} wide />

        <div className="mt-7 grid gap-7 md:grid-cols-2">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-[2rem] bg-brand-600 px-8 py-14 text-center md:px-14 md:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-100">
          Let's work together
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-white md:text-4xl">
          Welcoming freelance website and mobile development jobs
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-blue-100">
          Need a website for your organisation or a mobile app for your
          business? Tell me about it and let's build it together.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Get in touch <ArrowRight size={17} />
          </Link>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            View resume
          </a>
        </div>
      </section>
    </div>
  );
}
