import { services } from "@/data/portfolio";
import Reveal from "@/components/Reveal";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
      <div className="mb-10">
        <h2 className="font-display text-4xl font-medium md:text-5xl">
          How I can help
        </h2>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        {services.map((service, index) => (
          <Reveal
            as="article"
            key={service.title}
            className="border-t border-line pt-5 transition-colors duration-300 ease-editorial hover:border-accent/40"
            delay={0.08 * index}
          >
            <h3 className="mb-3 font-display text-2xl font-medium">
              {service.title}
            </h3>
            <p className="max-w-lg leading-7 text-muted">
              {service.description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
