"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { certificates, type CertificateItem } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";

export function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <section
      id="sertifikat"
      aria-labelledby="certificates-heading"
      className="scroll-mt-16 border-t border-ink/10 bg-surface py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="certificates-heading"
            className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight tracking-tight text-foreground"
          >
            Sertifikat &amp; Pelatihan
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-muted">
            Daftar pelatihan kerja yang relevan dengan lingkungan produksi,
            kebersihan dapur, dan garmen. Data dan gambar masih contoh
            sementara.
          </p>
        </div>

        <MotionReveal className="mt-10 border-t border-ink/15">
          <ul className="divide-y divide-ink/15">
            {certificates.map((cert) => (
              <li
                key={cert.id}
                className="flex flex-col gap-4 py-6 transition-colors sm:flex-row sm:items-center sm:gap-6 sm:px-3 sm:hover:bg-background/55 rounded-2xl"
              >
                <div className="flex items-center gap-4 sm:gap-5">
                  <div className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg border border-ink/10 bg-background sm:w-28">
                    <Image
                      src={cert.imageUrl}
                      alt={cert.imageAlt}
                      fill
                      sizes="(min-width: 640px) 7rem, 6rem"
                      className="object-cover"
                    />
                  </div>
                  <div className="sm:hidden">
                    <p className="font-display text-lg font-bold leading-tight text-tan-deep">
                      {cert.year}
                    </p>
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setSelected(cert);
                      }}
                      className="mt-0.5 inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-tan-deep underline decoration-tan-deep/45 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                    >
                      Buka sertifikat
                    </button>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="hidden items-center gap-2 text-xs font-bold text-muted sm:flex">
                    <span className="font-display text-sm text-tan-deep">
                      {cert.year}
                    </span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{cert.category}</span>
                  </div>
                  <h3 className="mt-0.5 font-display text-xl font-bold leading-snug tracking-tight text-foreground">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {cert.issuer}
                    <span className="sm:hidden"> &middot; {cert.category}</span>
                  </p>
                </div>

                <div className="hidden sm:block sm:shrink-0">
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelected(cert);
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center text-sm font-bold text-tan-deep underline decoration-tan-deep/45 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                  >
                    Buka sertifikat
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </MotionReveal>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key="certificate-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 sm:p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-ink/15 bg-background"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ink/10 bg-surface">
                <Image
                  src={selected.imageUrl}
                  alt={selected.imageAlt}
                  fill
                  sizes="(min-width: 640px) 32rem, 92vw"
                  className="object-cover"
                />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Tutup detail sertifikat"
                  className="absolute right-3 top-3 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-ink/20 bg-background/95 text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-muted">
                  <span>{selected.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{selected.year}</span>
                  {selected.isMock && (
                    <span className="rounded-md bg-surface px-2 py-0.5 text-muted">
                      Contoh data
                    </span>
                  )}
                </div>

                <h3
                  id="certificate-modal-title"
                  className="mt-2 font-display text-2xl font-bold leading-snug tracking-tight text-foreground"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-tan-deep">
                  {selected.issuer}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {selected.description}
                </p>

                <div className="mt-6 flex justify-end border-t border-ink/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-lg bg-accent px-5 text-sm font-bold text-accent-foreground transition-colors hover:bg-tan-deep hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
