import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Expand,
  ExternalLink,
  MapPin,
  X,
} from "lucide-react";

import SectionHeading from "../components/ui/SectionHeadings";
import Button from "../components/ui/Button";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";

interface ImagePreview {
  src: string;
  title: string;
}

export default function Experience() {
  const [selectedImage, setSelectedImage] = useState<ImagePreview | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const work = experiences.filter((e) => e.type === "work");
  const leadership = experiences.filter((e) => e.type === "leadership");

  const openImage = (image: ImagePreview) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedImage(image);
  };

  const closeImage = () => setSelectedImage(null);

  useEffect(() => {
    if (!selectedImage) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeImage();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedImage]);

  return (
    <div className="space-y-24">
      <section>
        <SectionHeading
          as="h1"
          eyebrow="Experience"
          title="Where I've worked"
          description="Backend engineering, client delivery and a startup, all aimed at communities across Uganda and Kenya."
        />

        <ol className="relative space-y-8 border-l-2 border-slate-200 pl-6 md:ml-3 md:pl-10">
          {work.map((exp) => (
            <li key={exp.id} className="relative">
              <span className="absolute -left-[33px] top-8 h-4 w-4 rounded-full border-4 border-slate-50 bg-brand-600 ring-2 ring-brand-200 md:-left-[49px]" />

              <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-brand-600">
                      {exp.period}
                    </p>
                    <h2 className="mt-1.5 text-xl font-bold text-ink md:text-2xl">
                      {exp.role}
                    </h2>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-600">
                      <span className="font-semibold text-slate-800">
                        {exp.organization}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1 text-sm">
                          <MapPin size={14} /> {exp.location}
                        </span>
                      )}
                    </p>
                  </div>

                  {exp.logo ? (
                    <img
                      src={exp.logo}
                      alt={exp.organization}
                      className="h-9 w-auto"
                    />
                  ) : (
                    <span className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                      <BriefcaseBusiness size={22} />
                    </span>
                  )}
                </div>

                <p className="mt-5 max-w-3xl leading-8 text-slate-600">
                  {exp.description}
                </p>

                {exp.highlights.length > 0 && (
                  <ul className="mt-5 space-y-3">
                    {exp.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-3 leading-7 text-slate-700"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(exp.stack || exp.links) && (
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
                    {exp.stack?.map((s) => (
                      <span
                        key={s}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {s}
                      </span>
                    ))}
                    {exp.links?.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
                      >
                        {l.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionHeading
          eyebrow="Leadership & volunteering"
          title="Beyond the code"
          description="Teaching, mentoring and sustainability work that shaped how I build for communities."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {leadership.map((exp) => (
            <article
              key={exp.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white"
            >
              {exp.image && (
                <button
                  type="button"
                  onClick={() =>
                    openImage({ src: exp.image!, title: exp.organization })
                  }
                  aria-label={`Enlarge image for ${exp.organization}`}
                  className="group relative h-48 cursor-zoom-in overflow-hidden bg-slate-100"
                >
                  <img
                    src={exp.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow-sm">
                    <Expand size={13} /> View
                  </span>
                </button>
              )}
              <div className="p-6">
                <p className="text-sm font-semibold text-brand-600">
                  {exp.period}
                  {exp.location ? ` · ${exp.location}` : ""}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-ink">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-slate-700">
                  {exp.organization}
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-2xl font-bold text-ink">
            Want the one-page version?
          </h2>
          <p className="mt-2 max-w-xl leading-7 text-slate-600">
            My resume has everything here in a format that's easy to share.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={profile.resumeUrl} variant="dark">
            View resume
          </Button>
          <Button to="/contact" variant="secondary">
            Let's connect <ArrowRight size={17} />
          </Button>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedImage.title} image preview`}
          onClick={closeImage}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeImage}
            aria-label="Close image preview"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
          >
            <X size={24} />
          </button>

          <div
            className="flex max-h-[90vh] w-full max-w-5xl flex-col items-center gap-5"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 className="text-center text-lg font-semibold text-white">
              {selectedImage.title}
            </h2>
            <img
              src={selectedImage.src}
              alt={`${selectedImage.title} enlarged`}
              className="max-h-[75vh] max-w-full rounded-xl object-contain"
            />
            <a
              href={selectedImage.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <ExternalLink size={16} />
              Open original
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
