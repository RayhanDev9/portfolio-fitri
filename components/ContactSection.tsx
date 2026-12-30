import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import { CvDownloadButton } from "./CvDownloadButton";
import { MotionReveal } from "./MotionReveal";

export function ContactSection() {
  return (
    <>
      <section
        id="kontak"
        aria-labelledby="contact-heading"
        className="border-t border-ink/10 bg-background py-14 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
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

              <div className="mt-7">
                <CvDownloadButton />
              </div>
            </MotionReveal>

            <MotionReveal
              delay={0.06}
              className="min-w-0 lg:col-span-6 lg:self-end"
            >
              <div className="divide-y divide-ink/15 border-y border-ink/15">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep sm:px-3"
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
                </a>

                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-16 items-center justify-between gap-4 py-4 transition-colors hover:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tan-deep sm:px-3"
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
                </a>

                <div className="py-4 sm:px-3">
                  <p className="text-xs font-bold text-muted">
                    Status Ketersediaan
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground">
                    {profile.availability}
                  </p>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      <footer className="border-t border-ink/10 bg-surface py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            &copy; 2026 {profile.fullName}. Portofolio kerja.
          </p>
          <p>
            {profile.photoCredit} &middot; Sebagian detail profil masih berupa
            contoh data.
          </p>
        </div>
      </footer>
    </>
  );
}
