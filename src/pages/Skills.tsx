import {
  Code2,
  Database,
  ClipboardList,
  Smartphone,
  Terminal,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeadings";
import { skillGroups } from "../data/skills";

const icons: Record<string, { icon: LucideIcon; tint: string }> = {
  Languages: { icon: Code2, tint: "bg-brand-50 text-brand-600" },
  "Web & Mobile": { icon: Smartphone, tint: "bg-sky-50 text-sky-600" },
  "Backend & Data": { icon: Database, tint: "bg-emerald-50 text-emerald-600" },
  "Tools & DevOps": { icon: Terminal, tint: "bg-slate-100 text-slate-700" },
  "Software Process": { icon: ClipboardList, tint: "bg-amber-50 text-amber-600" },
  "Professional Skills": { icon: Users, tint: "bg-rose-50 text-rose-600" },
};

export default function Skills() {
  return (
    <div className="space-y-16">
      <section>
        <SectionHeading
          as="h1"
          eyebrow="Skills"
          title="My toolkit"
          description="The languages, frameworks and practices I use to take software from requirements to production."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const { icon: Icon, tint } = icons[group.category] ?? {
              icon: Code2,
              tint: "bg-brand-50 text-brand-600",
            };

            return (
              <article
                key={group.category}
                className="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className={"rounded-2xl p-3 " + tint}>
                    <Icon size={22} />
                  </span>
                  <h2 className="text-lg font-bold text-ink">
                    {group.category}
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
