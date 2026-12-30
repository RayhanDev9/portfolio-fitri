export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Portofolio Fitri
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
        Kerangka project sudah bersih dan siap dibangun sesuai rencana di{" "}
        <code className="rounded bg-surface px-1.5 py-0.5 text-sm text-foreground">
          plan.md
        </code>
        .
      </p>
    </main>
  );
}
