import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const subscribeNoop = () => () => {};
const getCursorSupported = () =>
  window.matchMedia("(pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const getServerSnapshot = () => false;

export default function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getCursorSupported,
    getServerSnapshot,
  );
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState("default");
  const [label, setLabel] = useState("");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add("has-custom-cursor");

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setVariant("hidden");
        setLabel("");
        return;
      }

      if (target.closest("[data-magnetic]")) {
        setVariant("magnetic");
        setLabel("");
        return;
      }

      const cursorZone = target.closest("[data-cursor]");
      if (cursorZone) {
        setVariant("view");
        setLabel(cursorZone.getAttribute("data-cursor") || "View");
        return;
      }

      if (target.closest("a, button, [role='button']")) {
        setVariant("interactive");
        setLabel("");
        return;
      }

      setVariant("default");
      setLabel("");
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isHidden = !visible || variant === "hidden";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-9999"
    >
      <motion.div
        className="fixed left-0 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: variant === "default" && !isHidden ? 1 : 0,
          opacity: variant === "default" && !isHidden ? 1 : 0,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      />

      <motion.div
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent"
        style={{ x: ringX, y: ringY }}
        animate={{
          width:
            variant === "view"
              ? 68
              : variant === "interactive"
                ? 42
                : variant === "magnetic"
                  ? 0
                  : 28,
          height:
            variant === "view"
              ? 68
              : variant === "interactive"
                ? 42
                : variant === "magnetic"
                  ? 0
                  : 28,
          backgroundColor:
            variant === "view"
              ? "var(--color-accent)"
              : variant === "interactive"
                ? "color-mix(in srgb, var(--color-accent) 12%, transparent)"
                : "transparent",
          borderOpacity: variant === "view" ? 0 : 1,
          opacity: isHidden || variant === "magnetic" ? 0 : 1,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        {variant === "view" && label ? (
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-accent-ink">
            {label}
          </span>
        ) : null}
      </motion.div>
    </div>
  );
}
