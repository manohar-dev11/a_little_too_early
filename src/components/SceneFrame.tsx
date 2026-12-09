import type { ReactNode } from "react";
import { motion } from "motion/react";

export function SceneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.main
      className={`scene ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
