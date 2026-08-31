import { ThemeToggle } from "@/components/theme-toggle";

const features = [
  { label: "Theme-ready", value: "Light + dark" },
  { label: "Preference", value: "Saved locally" },
  { label: "Contrast", value: "AA considered" },
];

export default function Home() {
  return (
    <main className="min-h-screen px-5 py-5 sm:px-8 sm:py-8">
      <div className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-6xl flex-col sm:min-h-[calc(100vh-4rem)]">
        <header className="flex items-center justify-between border-b border-[var(--border)] pb-5">
          <a className="flex items-center gap-3" href="#main-content" aria-label="Confetti home">
            <span className="grid size-9 place-items-center rounded-xl bg-[var(--accent)] text-lg font-black text-[var(--accent-foreground)] shadow-[0_8px_24px_var(--shadow)]">
              C
            </span>
            <span className="text-sm font-bold tracking-[0.18em]">CONFETTI</span>
          </a>
          <ThemeToggle />
        </header>

        <section id="main-content" className="grid flex-1 items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              <span className="size-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              A calmer workspace
            </p>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-7xl">
              Make room for <span className="text-[var(--accent)]">good ideas.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
              A focused space for teams to shape thoughtful work. Switch themes whenever the moment calls for a different kind of clarity.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-bold text-[var(--accent-foreground)] transition-transform duration-200 hover:-translate-y-0.5" href="#overview">
                Explore the workspace
              </a>
              <a className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-bold transition-colors duration-200 hover:border-[var(--accent)] hover:bg-[var(--surface-raised)]" href="#details">
                See what&apos;s inside
              </a>
            </div>
          </div>

          <aside id="overview" className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_24px_70px_var(--shadow)] sm:p-8">
            <div className="mb-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-[var(--muted)]">Workspace overview</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">Everything in balance.</h2>
              </div>
              <span className="rounded-full bg-[var(--surface-raised)] px-3 py-1 text-xs font-bold text-[var(--accent)]">LIVE</span>
            </div>
            <div className="space-y-5">
              {features.map((feature) => (
                <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-5 last:border-0 last:pb-0" key={feature.label}>
                  <span className="text-sm text-[var(--muted)]">{feature.label}</span>
                  <span className="text-sm font-bold">{feature.value}</span>
                </div>
              ))}
            </div>
            <div id="details" className="mt-8 rounded-2xl bg-[var(--surface-raised)] p-5">
              <p className="text-sm font-bold">A little more light</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Your choice is remembered on this device, so the interface feels familiar every time you return.</p>
            </div>
          </aside>
        </section>

        <footer className="border-t border-[var(--border)] py-5 text-xs text-[var(--muted)]">
          Built for focus · Designed to adapt
        </footer>
      </div>
    </main>
  );
}
