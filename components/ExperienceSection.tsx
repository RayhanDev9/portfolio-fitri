import { MapPin } from "lucide-react";
import Image from "next/image";
import { experiences } from "@/data/portfolio";
import { MotionReveal } from "./MotionReveal";

export function ExperienceSection() {
  return (
    <section
      id="pengalaman"
      aria-labelledby="experience-heading"
      className="scroll-mt-16 border-t border-ink/10 bg-background py-12 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2
            id="experience-heading"
            className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight tracking-tight text-foreground"
          >
            Pengalaman &amp; Perjalanan
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Ringkasan tempat kerja dan perjalanan pendidikan. Nama MBG dan
            Pabrik Jahit Baju Universitas Pamulang berasal dari riwayat nyata,
            sedangkan periode, posisi, dan rincian tugas masih berupa contoh
            data sementara.
          </p>
        </div>

        <MotionReveal className="mt-10 sm:mt-12">
          <ol className="relative space-y-10 border-l border-ink/20 pl-6 sm:space-y-12 sm:pl-9">
            {experiences.map((item) => {
              const isWork = item.type === "work";
              return (
                <li
                  key={item.id}
                  className="relative border-b border-ink/10 pb-10 last:border-b-0 last:pb-0 sm:pb-12"
                >
                  <span
                    aria-hidden="true"
                    className={
                      isWork
                        ? "absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-background bg-accent sm:-left-[43px]"
                        : "absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-sage-deep bg-background sm:-left-[43px]"
                    }
                  />

                  <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="min-w-0 lg:col-span-4">
                      <p className="font-display text-lg font-bold leading-snug text-foreground">
                        {item.period}
                      </p>
                      <p className="mt-1 text-sm font-bold text-muted">
                        {isWork ? "Pengalaman Kerja" : "Pendidikan"}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-tan-deep"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item.location}</span>
                      </p>

                      {item.imageUrl && (
                        <div className="relative mt-4 aspect-[16/10] w-full max-w-md  overflow-hidden rounded-2xl border border-ink/10 bg-surface lg:max-w-75 lg:mx-0 md:mx-auto">
                          <Image
                            src={item.imageUrl}
                            alt={item.imageAlt ?? item.organization}
                            fill
                            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 28rem, 92vw"
                            className={`object-cover ${item.imagePosition ?? "object-center"}`}
                          />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 lg:col-span-8">
                      <h3 className="font-display text-2xl font-bold leading-snug tracking-tight text-foreground">
                        {item.organization}
                      </h3>
                      <p className="mt-1 text-base font-bold text-tan-deep">
                        {item.role}
                      </p>
                      <p className="mt-0.5 text-sm text-muted">
                        {item.division}
                      </p>

                      <p className="mt-4 max-w-prose text-base leading-relaxed text-foreground">
                        {item.summary}
                      </p>

                      <div className="mt-4">
                        <p className="text-sm font-bold text-foreground">
                          {isWork ? "Tugas harian (contoh)" : "Aktivitas utama"}
                        </p>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-tan-deep">
                          {item.dailyTasks.map((task) => (
                            <li key={task}>{task}</li>
                          ))}
                        </ul>
                      </div>

                      {item.standards.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.standards.map((std) => (
                            <span
                              key={std}
                              className="rounded-md border border-sage-deep/35 bg-background/75 px-2.5 py-1 text-xs font-bold text-foreground"
                            >
                              {std}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </MotionReveal>
      </div>
    </section>
  );
}
