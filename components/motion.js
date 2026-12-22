export const editorialEase = [0.22, 1, 0.36, 1];

export const revealTransition = {
  duration: 0.55,
  ease: editorialEase,
};

export const tapTransition = {
  duration: 0.16,
  ease: editorialEase,
};

export const heroContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.09,
    },
  },
};

export const heroItemVariants = {
  hidden: { y: 16 },
  visible: {
    y: 0,
    transition: revealTransition,
  },
};
