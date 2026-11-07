import Link from "next/link";

const features = [
  {
    title: "Fast setup",
    description:
      "Go from idea to authenticated product in a few focused steps.",
  },
  {
    title: "Secure by default",
    description:
      "Built for clean session handling and dependable user access control.",
  },
  {
    title: "Simple UX",
    description:
      "A frictionless sign-in flow that feels natural for your users.",
  },
];

const stats = [
  { label: "Sign-ins", value: "12.4k" },
  { label: "Uptime", value: "99.9%" },
  { label: "Satisfaction", value: "98%" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm space-y-24">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-sm font-semibold text-white">
              A
            </div>
            <span className="text-lg font-semibold tracking-tight">
              AuthFlow
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">
              Features
            </a>
            <a href="#security" className="transition hover:text-slate-900">
              Security
            </a>
            <a href="#pricing" className="transition hover:text-slate-900">
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900">
              Sign in
            </Link>
            <Link
              href="/register"
              className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700">
              Create account
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:px-8">
        <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm">
              Built for teams shipping secure apps
            </div>

            <h1 className="max-w-xl text-5xl font-semibold tracking-[-0.06em] text-slate-950 sm:text-6xl">
              Authentication that feels effortless.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Clean sign-in experiences, confident security, and a product flow
              your users can trust from day one.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-base font-medium text-white transition hover:bg-slate-700">
                Get started
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-base font-medium text-slate-800 transition hover:border-slate-400">
                Sign in
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.08)]">
            <div className="rounded-[22px] border border-slate-200 bg-slate-50 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Workspace</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">
                    Northstar
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  Live
                </span>
              </div>

              <div className="space-y-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <span className="text-sm text-slate-500">{stat.label}</span>
                    <span className="text-lg font-semibold text-slate-900">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-slate-900 p-4 text-white">
                <p className="text-sm text-slate-300">Security score</p>
                <div className="mt-2 flex items-end justify-between">
                  <span className="text-3xl font-semibold">94%</span>
                  <span className="text-xs text-emerald-300">
                    +12.8% this month
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl">
              Simple tools for secure product experiences.
            </h2>
          </div>

          <div id="security" className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.04)]">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-lg text-slate-900">
                  ✓
                </div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="pricing"
          className="mt-24 rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_16px_40px_rgba(15,23,42,0.04)] sm:p-10">
          <div className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
                Pricing
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-900 sm:text-4xl">
                Start free. Grow when you need more.
              </h2>
            </div>

            <div className="rounded-full border border-slate-200 bg-slate-50 px-6 py-4 text-left">
              <p className="text-sm text-slate-500">From</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-slate-900">
                  $0
                </span>
                <span className="text-slate-500">/ month</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
