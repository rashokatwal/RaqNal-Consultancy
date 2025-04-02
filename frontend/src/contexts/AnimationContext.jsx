import { createContext, useContext } from "react";
import { motion } from "framer-motion";

const AnimationContext = createContext();

export const useAnimation = () => useContext(AnimationContext);
export const Animated = ({ children, delay = 0, duration = 0.6, className }) => {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration, ease: "easeOut", delay },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      variants={fadeInVariants}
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
