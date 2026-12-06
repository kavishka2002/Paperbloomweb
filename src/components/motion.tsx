"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FadeIn({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.15 }} animate={{ y: reduced ? 0 : [8, 0] }} transition={{ duration: reduced ? 0 : 0.45, ease: "easeOut" }}>{children}</motion.div>;
}
