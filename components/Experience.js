import { awards, certifications, education, experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-y border-line bg-surface/60"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2
          id="experience-heading"
          className="mb-10 font-display text-4xl font-medium md:text-5xl"
        >
          Experience &amp; Education
        </h2>
        <div className="grid gap-12 md:grid-cols-2">
          <section aria-labelledby="work-history-heading">
            <h3
              id="work-history-heading"
              className="mb-5 font-display text-2xl font-medium"
            >
              Experience
            </h3>
            <div className="space-y-6">
              {experience.map((item) => (
                <article
                  key={item.organization}
                  className="border-t border-line pt-4"
                >
                  <h4 className="font-medium">{item.organization}</h4>
                  <p className="mt-1 text-sm text-muted">{item.period}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="space-y-10">
            <section aria-labelledby="education-heading">
              <h3
                id="education-heading"
                className="mb-5 font-display text-2xl font-medium"
              >
                Education
              </h3>
              {education.map((item) => (
                <article
                  key={item.institution}
                  className="border-t border-line pt-4"
                >
                  <h4 className="font-medium">{item.qualification}</h4>
                  <p className="mt-1 text-muted">{item.institution}</p>
                  <p className="mt-1 text-sm text-muted">{item.period}</p>
                </article>
              ))}
            </section>

            <section aria-labelledby="certifications-heading">
              <h3
                id="certifications-heading"
                className="mb-4 font-display text-2xl font-medium"
              >
                Certifications &amp; Awards
              </h3>
              <p className="mb-2 text-sm text-muted">Cisco Skills for All</p>
              <ul className="mb-5 list-inside list-disc space-y-1 text-muted">
                {certifications.map((certification) => (
                  <li key={certification}>{certification}</li>
                ))}
              </ul>
              <ul className="list-inside list-disc space-y-1 text-muted">
                {awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
