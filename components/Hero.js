import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import MagneticButton from "@/components/MagneticButton";
import {
  heroContainerVariants,
  heroItemVariants,
  tapTransition,
} from "@/components/motion";
import Reveal from "@/components/Reveal";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-24"
    >
      <motion.div
        initial={shouldReduceMotion ? false : "hidden"}
        animate="visible"
        variants={heroContainerVariants}
      >
        <motion.h1
          variants={heroItemVariants}
          className="mb-6 max-w-2xl font-display text-5xl font-medium leading-tight tracking-tight md:text-7xl"
        >
          Web development and IT support.
        </motion.h1>
        <motion.p
          variants={heroItemVariants}
          className="mb-8 max-w-xl text-lg leading-8 text-muted"
        >
          {profile.introduction}
        </motion.p>
        <motion.div
          variants={heroItemVariants}
          className="flex flex-wrap gap-3"
        >
          <MagneticButton>
            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={tapTransition}
              className="inline-flex min-h-12 items-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink"
              href="#work"
              data-magnetic
            >
              Explore selected work
            </motion.a>
          </MagneticButton>
          <MagneticButton>
            <motion.a
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={tapTransition}
              className="inline-flex min-h-12 items-center rounded-full border border-line px-6 py-3 text-sm font-medium text-ink"
              href={profile.resume}
              data-magnetic
            >
              Download resume
            </motion.a>
          </MagneticButton>
        </motion.div>
      </motion.div>
      <Reveal
        className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-4xl bg-surface"
        delay={0.12}
      >
        <Image
          src="/images/profile.jpg"
          alt="Portrait of Samuel Lwanga"
          fill
          priority
          sizes="(max-width: 768px) 90vw, 40vw"
          className="object-cover"
        />
      </Reveal>
    </section>
  );
}
