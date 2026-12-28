"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: -4,
          transition: { duration: 0.08, ease: "easeIn" },
        }}
        transition={{ duration: 0.17, ease: EASE_OUT }}
      >
        {children}
      </m.div>
    </AnimatePresence>
  );
}
