"use client";

import { m } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

export function CaseBody({ html }: { html: string }) {
  return (
    <m.article
      className="case-prose"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
