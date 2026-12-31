import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import { about, skillGroups, type SkillGroup } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";

function SkillIcon({ icon }: { icon: SkillGroup["icon"] }) {
  const iconClass = "h-5 w-5 text-foreground";
  switch (icon) {
    case "shield":
      return (
        <ShieldCheck
          className={iconClass}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "scissors":
      return (
        <Scissors className={iconClass} strokeWidth={1.75} aria-hidden="true" />
      );
    case "check":
      return (
        <CheckCircle2
          className={iconClass}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      );
    case "clock":
      return (
        <Clock className={iconClass} strokeWidth={1.75} aria-hidden="true" />
      );
  }
}

export function AboutSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-ink/10 bg-surface py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <MotionReveal className="min-w-0 lg:col-span-7">
            <span className="font-display text-sm font-bold uppercase tracking-wider text-sage-deep">
              Tentang Saya
            </span>
            <h2
              id="about-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight tracking-tight text-foreground"
            >
              Terbiasa kerja rapi sesuai standar
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              {about.intro.map((paragraph, index) => (
                <p key={index} className="max-w-prose">
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-8 grid gap-5 border-t border-ink/10 pt-6 sm:grid-cols-3">
              {about.workValues.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="font-display text-base font-bold text-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </MotionReveal>

          <MotionReveal
            delay={0.08}
            className="min-w-0 lg:col-span-5 lg:ml-5 lg:self-end"
          >
            <div className="lg:grid">
              <div className="border-t lg:self-end border-ink/15 pt-6 lg:pt-5 lg:justify-end">
                <div className="flex items-center gap-2.5">
                  <GraduationCap
                    className="h-5 w-5 shrink-0 text-tan-deep"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                    Pendidikan
                  </h3>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-3  lg:mt-4 lg:grid-cols-1 lg:gap-0 lg:justify-items-stretch lg:text-left lg:divide-y lg:divide-ink/10 ">
                  {about.education.map((edu) => (
                    <div
                      key={`${edu.school}-${edu.period}`}
                      className="min-w-0 lg:py-3.5 lg:first:pt-0 lg:last:pb-0"
                    >
                      <p className="text-base font-bold text-foreground">
                        {edu.school}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">
                        {edu.level} &middot; {edu.major}
                      </p>
                      <p className="mt-1 font-display text-xs font-bold uppercase tracking-wider text-sage-deep">
                        {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>

        <div className="mt-14 border-t border-ink/10 pt-12 lg:mt-16">
          <MotionReveal>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-display text-sm font-bold uppercase tracking-wider text-tan-deep">
                  Keahlian &amp; Standar Kerja
                </span>
                <h3 className="mt-1.5 font-display text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight tracking-tight text-foreground">
                  Keterampilan lapangan yang siap dipakai
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Disesuaikan untuk kebutuhan area produksi, kebersihan dapur MBG,
                dan pengerjaan garmen/konveksi.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {skillGroups.map((group, index) => (
              <MotionReveal
                key={group.id}
                delay={0.05 * index}
                className="min-w-0 border-t border-ink/15 pt-5"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sage bg-background">
                    <SkillIcon icon={group.icon} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-xl font-bold leading-snug text-foreground">
                      {group.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {group.summary}
                    </p>
                    <ul
                      aria-label={`Daftar keahlian ${group.title}`}
                      className="mt-3.5 flex flex-wrap gap-2"
                    >
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-bold text-foreground"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
