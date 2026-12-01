import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[85vh] max-w-[1280px] flex-col justify-center px-6 py-24"
    >
      <p className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-muted">
        Frontend Engineer · UI Architect
      </p>

      <h1 className="max-w-5xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">
        Building digital experiences with intention.
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
        I'm Anush — a Frontend Engineer focused on UI Engineering,
        design systems and accessible interfaces.
      </p>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="#projects"
          className="rounded-full bg-foreground px-7 py-4 text-sm text-background transition-opacity hover:opacity-80"
        >
          Explore my work ↗
        </Link>

        <Link
          href="#contact"
          className="rounded-full border border-border px-7 py-4 text-sm transition-colors hover:bg-surface"
        >
          Let's talk
        </Link>
      </div>

      <div className="mt-20 flex flex-wrap justify-between gap-4 border-t border-border pt-6">
        <span className="font-mono text-xs text-muted">
          YEREVAN, ARMENIA
        </span>

        <span className="font-mono text-xs text-muted">
          AVAILABLE WORLDWIDE
        </span>
      </div>
    </section>
  );
}