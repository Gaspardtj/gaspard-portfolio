import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import Button from "../components/ui/Button";
import ProjectCard from "../components/ui/ProjectCard";
import SectionHeading from "../components/ui/SectionHeadings";

import { projects } from "../data/projects";
import { profile } from "../data/profile";

export default function Projects() {
  const clientSites = projects.filter((p) => p.category === "client");
  const apps = projects.filter(
    (p) => p.category === "app" && p.id !== "dailynotes"
  );
  const dailyNotes = projects.find((p) => p.id === "dailynotes")!;

  return (
    <div className="space-y-24">
      <section>
        <SectionHeading
          as="h1"
          eyebrow="Projects"
          title="Software for real people"
          description="Android apps, client websites in production and systems built to solve everyday problems."
        />

        <ProjectCard project={dailyNotes} wide />
      </section>

      <section>
        <SectionHeading
          eyebrow="Freelance · Nov – Dec 2026"
          title="Client websites"
          description="Built and launched for two community-based organisations in Kyangwali Refugee Settlement, Uganda. Both are live today."
        />
        <div className="grid gap-7 md:grid-cols-2">
          {clientSites.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Apps & systems"
          title="More things I've built"
        />
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {apps.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-2xl font-bold text-ink">Want to see the code?</h2>
          <p className="mt-2 max-w-xl leading-7 text-slate-600">
            More of my work lives on GitHub. I'm also open to collaborating
            with other developers and organisations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={profile.github} variant="dark">
            <FaGithub size={17} />
            GitHub
          </Button>
          <Button to="/contact" variant="secondary">
            Contact me <ArrowRight size={17} />
          </Button>
        </div>
      </section>
    </div>
  );
}
