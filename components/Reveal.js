import { motion, useReducedMotion } from "framer-motion";
import { revealTransition } from "@/components/motion";

export default function Reveal({
  as = "div",
  className,
  children,
  delay = 0,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = as === "article" ? motion.article : motion.div;

  return (
    <Component
      {...props}
      className={className}
      initial={shouldReduceMotion ? false : { y: 18 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </Component>
  );
}
