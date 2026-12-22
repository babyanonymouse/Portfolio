import Image from "next/image";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24"
    >
      <div>
        <h1 className="mb-6 max-w-2xl font-display text-5xl font-medium leading-tight tracking-tight md:text-7xl">
          Web development and IT support.
        </h1>
        <p className="mb-8 max-w-xl text-lg leading-8 text-muted">
          {profile.introduction}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink"
            href="#work"
          >
            Explore selected work
          </a>
          <a
            className="inline-flex min-h-12 items-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink"
            href={profile.resume}
          >
            Download resume
          </a>
        </div>
      </div>
      <div className="relative mx-auto aspect-[1/1] w-full max-w-md overflow-hidden rounded-[2rem] bg-surface">
        <Image
          src="/images/profile.jpg"
          alt="Portrait of Samuel Lwanga"
          fill
          priority
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
