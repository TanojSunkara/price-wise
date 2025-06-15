
import { Variants } from "framer-motion";

export const shakeVariants: Variants = {
  hidden: { x: 0 },
  show: {
    x: [-10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};

export const FADE_UP_ANIMATION_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring"
    }
  }
};
