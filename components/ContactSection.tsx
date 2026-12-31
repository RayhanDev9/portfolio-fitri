import {
  ArrowUp,
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { contact, navItems, profile } from "@/data/portfolio";
import { CvDownloadButton } from "./CvDownloadButton";
import { MotionReveal } from "./MotionReveal";

export function ContactSection() {
  const footerLinks = navItems.filter(
    (item) => item.href !== "#kontak" && item.href !== "#home"
  );

  return (
    <>
      <section
        id="kontak"
        aria-labelledby="contact-heading"
        className="scroll-mt-16 border-t border-ink/10 bg-background py-12 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <MotionReveal className="min-w-0 lg:col-span-6">
              <h2
                id="contact-heading"
                className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight tracking-tight text-foreground"
              >
                Kontak &amp; Ketersediaan
              </h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">
                Silakan hubungi melalui email atau WhatsApp untuk informasi
                lowongan, jadwal wawancara, maupun konfirmasi kesiapan kerja.
              </p>

              <dl className="mt-6 space-y-3 text-sm text-foreground">
                <div className="flex items-center gap-2.5">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-tan-deep"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Domisili</dt>
                  <dd className="font-bold">
                    {contact.location}
                    <span className="ml-1.5 font-normal text-muted">
                      (contoh)
                    </span>
                  </dd>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="h-4 w-4 shrink-0 text-sage-deep"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <dt className="sr-only">Kesiapan shift</dt>
                  <dd className="font-bold">{contact.shiftReadiness}</dd>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-start gap-3">
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-colors hover:bg-tan-deep hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Chat WhatsApp</span>
                </a>
                <CvDownloadButton />
              </div>
            </MotionReveal>

            <MotionReveal
              delay={0.06}
              className="min-w-0 lg:col-span-6 lg:pt-2"
            >
              <div className="divide-y divide-ink/15 border-y border-ink/15">
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep sm:px-3"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-surface">
                      <Mail
                        className="h-4 w-4 text-tan-deep"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-muted">
                        Email (contoh)
                      </p>
                      <p className="truncate text-base font-bold text-foreground">
                        {contact.email}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-tan-deep transition-colors group-hover:text-foreground">
                    <span className="hidden sm:inline">Kirim</span>
                    <ArrowUpRight
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </a>

                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep sm:px-3"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-surface">
                      <MessageCircle
                        className="h-4 w-4 text-sage-deep"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-muted">WhatsApp</p>
                      <p className="truncate text-base font-bold text-foreground">
                        {contact.whatsappLabel}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-tan-deep transition-colors group-hover:text-foreground">
                    <span className="hidden sm:inline">Buka</span>
                    <ArrowUpRight
                      className="h-4 w-4"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                </a>

                <div className="flex items-center gap-3.5 py-4 sm:px-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ink/15 bg-surface">
                    <CalendarCheck
                      className="h-4 w-4 text-sage-deep"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-muted">
                      Status Ketersediaan
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-foreground">
                      {profile.availability}
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-surface py-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <a
                href="#home"
                className="font-display text-xl font-bold tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
              >
                {profile.brandName}
              </a>
              <span className="text-xs text-muted">
                &copy; 2026 {profile.fullName}. Portofolio kerja.
              </span>
            </div>

            <nav
              aria-label="Navigasi footer"
              className="flex flex-wrap items-center gap-x-5 gap-y-1"
            >
              {footerLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-xs font-bold text-muted transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#home"
                className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-tan-deep transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep"
              >
                <span>Ke atas</span>
                <ArrowUp
                  className="h-3.5 w-3.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </nav>
          </div>

          <p className="mt-4 border-t border-ink/10 pt-4 text-xs text-muted">
            {profile.photoCredit} &middot; Sebagian detail profil masih berupa
            contoh data.
          </p>
        </div>
      </footer>
    </>
  );
}
