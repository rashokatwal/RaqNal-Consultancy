import { createContext, useContext } from "react";
import { motion } from "framer-motion";

const AnimationContext = createContext();

export const useAnimation = () => useContext(AnimationContext);

export const Animated = ({
  children,
  type = "fade-in", // Default animation type
  delay = 0.2,
  duration = 0.6,
  className,
}) => {
  // Define multiple animation variants
  const variants = {
    "fade-in": {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration, ease: "easeOut", delay } },
    },
    "slide-from-left": {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0, transition: { duration, ease: "easeOut", delay } },
    },
    "slide-from-right": {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0, transition: { duration, ease: "easeOut", delay } },
    },
    "slide-from-top": {
      hidden: { opacity: 0, y: -50 },
      visible: { opacity: 1, y: 0, transition: { duration, ease: "easeOut", delay } },
    },
    "slide-from-bottom": {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0, transition: { duration, ease: "easeOut", delay } },
    },
    "zoom-in": {
      hidden: { opacity: 0, scale: 0.9 },
      visible: { opacity: 1, scale: 1, transition: { duration, ease: "easeOut", delay } },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={variants[type] || variants["fade-in"]}
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const AnimationProvider = ({ children }) => {
  return (
    <AnimationContext.Provider value={{ Animated }}>
      {children}
    </AnimationContext.Provider>
  );
};
