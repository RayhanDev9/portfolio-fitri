"use client";

import { ArrowRight, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { profile } from "@/data/portfolio";
import { CvDownloadButton } from "./CvDownloadButton";

const easeOutSmooth = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="max-sm:mt-10 sm:scroll-mt-16 bg-background max-md:pb-12 max-md:pt-2 sm:py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOutSmooth }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="font-display text-sm font-bold uppercase tracking-wider text-sage-deep">
              {profile.role}
            </span>
            {profile.isMock && (
              <span className="rounded-md border border-ink/10 bg-surface px-2.5 py-0.5 text-xs font-bold text-muted">
                Contoh data
              </span>
            )}
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: easeOutSmooth }}
            className="mt-4 font-display text-[clamp(2.75rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-foreground"
          >
            {profile.fullName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: easeOutSmooth }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.headlineSummary}
          </motion.p>

          <motion.dl
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: easeOutSmooth }}
            className="mt-7 flex flex-col gap-3 border-y border-ink/10 py-4 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3"
          >
            <div className="flex items-center gap-2.5 text-sm text-foreground">
              <MapPin
                className="h-4 w-4 shrink-0 text-tan-deep"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Domisili</dt>
                <dd className="font-bold">
                  {profile.location}
                  <span className="ml-1.5 font-normal text-muted">[mock]</span>
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-foreground">
              <Clock
                className="h-4 w-4 shrink-0 text-sage-deep"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Kesiapan shift</dt>
                <dd className="font-bold">{profile.shiftReadiness}</dd>
              </div>
            </div>
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24, ease: easeOutSmooth }}
            className="mt-7 flex flex-wrap items-start gap-3"
          >
            <motion.a
              href="#kontak"
              whileTap={{ scale: 0.985 }}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-tan-deep hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
            >
              <span>Hubungi Saya</span>
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.75} />
            </motion.a>
            <CvDownloadButton />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: easeOutSmooth }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-ink/10 bg-surface">
            <Image
              src={profile.photoUrl}
              alt={profile.photoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 92vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
