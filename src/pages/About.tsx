import { Award, BookOpen, GraduationCap } from "lucide-react";
import Photo from "../components/ui/Photo";
import SectionHeading from "../components/ui/SectionHeadings";
import { images } from "../data/images";
import { profile } from "../data/profile";

const coursework = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "System Analysis & Design",
  "Software Engineering",
  "Website Design",
];

export default function About() {
  return (
    <div className="space-y-24">
      <section className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
          <div className="absolute -inset-3 -z-10 -rotate-2 rounded-[2.5rem] bg-gradient-to-br from-emerald-100 via-sky-100 to-brand-200" />
          <Photo
            src={images.profile}
            alt={profile.name}
            className="aspect-[4/5] w-full rounded-[2rem] object-cover object-[center_20%] shadow-xl shadow-slate-300/60"
          />
        </div>

        <div>
          <SectionHeading as="h1" eyebrow="About" title="Hi, I'm Gaspard." />

          <div className="-mt-4 space-y-5 text-lg leading-8 text-slate-600">
            <p>
              I'm a third-year Software Engineering student at United States
              International University – Africa in Nairobi, and I build
              full-stack web, backend and Android software for real users.
            </p>
            <p>
              Most recently I was a Software Engineering Intern at
              SELIT.africa, where I co-led delivery of a bilingual marketplace
              for refugee and host communities in Kyangwali, writing its Django
              REST backend and its full SDLC documentation. After that I built
              and launched websites for two community organisations in the same
              settlement.
            </p>
            <p>
              Outside of code I'm a Millennium Fellow, I've trained more than
              200 students in digital skills, and I'm co-founding Nzuri Tech
              Solutions to help SMEs, NGOs and schools go digital.
            </p>
            <p className="font-medium text-ink">
              I'm currently looking for a software engineering internship.
            </p>
          </div>
        </div>
      </section>

      <section>
        <SectionHeading eyebrow="Education" title="Where I've studied" />

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <span className="rounded-2xl bg-brand-50 p-3 text-brand-600">
                <GraduationCap size={26} />
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                Sep 2024 – Jun 2028 (Expected)
              </span>
            </div>
            <h3 className="mt-5 text-xl font-bold text-ink">
              {profile.degree}
            </h3>
            <p className="mt-1 text-slate-600">
              {profile.university} · Nairobi, Kenya
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Relevant coursework
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
            <span className="inline-flex rounded-2xl bg-emerald-50 p-3 text-emerald-600">
              <BookOpen size={26} />
            </span>
            <h3 className="mt-5 text-xl font-bold text-ink">
              Uganda Advanced & Ordinary Certificates
            </h3>
            <p className="mt-1 text-slate-600">UACE 2022 · UCE 2019</p>
            <div className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <Award size={20} className="shrink-0" />
              CNOOC Best Performer's Award for outstanding UCE results (2020);
              Sanitation Prefect (2021–2022).
            </div>
          </article>
        </div>
      </section>

      <section className="grid gap-10 md:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Interests" title="What I care about" />
          <div className="-mt-2 flex flex-wrap gap-2.5">
            {profile.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionHeading eyebrow="Languages" title="What I speak" />
          <div className="-mt-2 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {profile.languages.map((language) => (
              <div
                key={language.name}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <span className="font-medium text-ink">{language.name}</span>
                <span
                  className={
                    "rounded-full px-2.5 py-0.5 text-xs font-semibold " +
                    (language.level === "Fluent"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600")
                  }
                >
                  {language.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
