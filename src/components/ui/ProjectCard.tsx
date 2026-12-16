import { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Fingerprint,
  Lock,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
  wide?: boolean;
}

/** A drawn phone used as the cover for the DailyNotes Android app. */
function PhoneCover() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-600 via-brand-600 to-sky-500">
      <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute -bottom-16 right-0 h-56 w-56 rounded-full bg-sky-300/20 blur-2xl" />

      <div className="relative w-[148px] rotate-[-6deg] rounded-[1.9rem] border-[5px] border-slate-900 bg-slate-50 p-3 shadow-2xl shadow-slate-900/40 transition-transform duration-500 group-hover:rotate-0">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300" />
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-bold text-ink">Today</span>
          <Lock size={11} className="text-brand-600" />
        </div>
        {["Morning pages", "Team stand-up", "Gym at 6pm"].map((t, i) => (
          <div
            key={t}
            className="mb-2 rounded-lg bg-white p-2 shadow-sm ring-1 ring-slate-200"
          >
            <div className="text-[9px] font-semibold text-ink">{t}</div>
            <div
              className={
                "mt-1 h-1 rounded bg-slate-200 " + (i === 1 ? "w-2/3" : "w-full")
              }
            />
          </div>
        ))}
        <div className="mt-3 flex justify-center">
          <span className="rounded-full bg-brand-50 p-2 text-brand-600">
            <Fingerprint size={16} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, wide = false }: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const cover =
    project.id === "dailynotes" ? (
      <PhoneCover />
    ) : project.image && !imageFailed ? (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    ) : null;

  return (
    <article
      className={
        "group flex overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 " +
        (wide ? "flex-col md:flex-row" : "flex-col")
      }
    >
      {cover && (
      <div
        className={
          "relative shrink-0 overflow-hidden bg-slate-100 " +
          (wide ? "h-72 md:h-auto md:w-[46%]" : "h-56")
        }
      >
        {cover}
        {project.logo && (
          <img
            src={project.logo}
            alt=""
            className="absolute bottom-3 left-3 h-11 w-11 rounded-xl bg-white object-contain p-1 shadow-md"
          />
        )}
        {project.category === "client" && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm backdrop-blur">
            Live client site
          </span>
        )}
      </div>
      )}

      <div className={"flex flex-1 flex-col " + (wide ? "p-7 md:p-9" : "p-6")}>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
          {project.role}
          {project.year ? ` · ${project.year}` : ""}
        </p>

        <h3 className={"mt-2 font-bold text-ink " + (wide ? "text-3xl" : "text-xl")}>
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {project.tagline}
        </p>

        <p className="mt-4 leading-7 text-slate-600">{project.description}</p>

        {wide && project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-6 text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                {h}
              </li>
            ))}
          </ul>
        )}

        {project.technologies.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {(project.githubUrl || project.liveUrl || project.download) && (
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            {project.download && (
              <a
                href={project.download.url}
                download
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700"
              >
                <Download size={16} />
                {project.download.label}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Visit {project.liveUrl.replace("https://", "")}
                <ArrowUpRight size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-slate-50"
              >
                <FaGithub size={15} />
                View code
              </a>
            )}
            {project.download && (
              <span className="text-xs text-slate-500">
                {project.download.meta}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
