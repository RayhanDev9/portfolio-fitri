"use client";

import { FileDown } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { contact } from "@/data/portfolio";

interface CvDownloadButtonProps {
  className?: string;
  label?: string;
}

export function CvDownloadButton({
  className = "",
  label = "Unduh CV (PDF)",
}: CvDownloadButtonProps) {
  const [showNotice, setShowNotice] = useState(false);

  if (contact.cvUrl) {
    return (
      <motion.a
        href={contact.cvUrl}
        download
        whileTap={{ scale: 0.985 }}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-ink/20 bg-surface px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep ${className}`}
      >
        <FileDown className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{label}</span>
      </motion.a>
    );
  }

  return (
    <div className="inline-flex flex-col items-start gap-2">
      <motion.button
        type="button"
        whileTap={{ scale: 0.985 }}
        onClick={() => setShowNotice((prev) => !prev)}
        className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-ink/20 bg-surface px-5 py-2.5 text-sm font-bold text-foreground transition-colors hover:bg-accent-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep ${className}`}
        aria-expanded={showNotice}
      >
        <FileDown className="h-4 w-4 shrink-0" strokeWidth={1.75} />
        <span>{label}</span>
      </motion.button>
      {showNotice && (
        <p
          role="status"
          aria-live="polite"
          className="max-w-xs rounded-md border border-sage-deep/40 bg-surface px-3 py-2 text-xs leading-relaxed text-foreground"
        >
          {contact.cvNotice}
        </p>
      )}
    </div>
  );
}
