import Image from "next/image";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="work" className="border-y border-line bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-medium md:text-5xl">
            Projects
          </h2>
          <p className="max-w-md text-muted">
            A selection of projects, including a published site and work from
            my development experience.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="min-w-0 border-t border-line pt-5"
            >
              {project.image && (
                <div className="relative mb-5 aspect-16/10 overflow-hidden rounded-xl bg-surface">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}
              <h3 className="mb-2 wrap-break-word font-display text-2xl font-medium">
                {project.name}
              </h3>
              {project.summary && (
                <p className="mb-4 text-muted">{project.summary}</p>
              )}
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-accent underline underline-offset-4"
                >
                  Visit project
                </a>
              )}
              {project.privateRepository && (
                <p className="text-sm text-muted">Repository is private</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
