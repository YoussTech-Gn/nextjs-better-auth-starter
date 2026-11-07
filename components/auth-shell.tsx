import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  sideItems: string[];
  accent: "slate" | "cyan";
  children: ReactNode;
  footerText: string;
  footerLinkHref: string;
  footerLinkLabel: string;
};

export function AuthShell({
  eyebrow,
  title,
  sideItems,
  accent,
  children,
  footerText,
  footerLinkHref,
  footerLinkLabel,
}: AuthShellProps) {
  const dotClassName =
    accent === "cyan"
      ? "bg-cyan-300 text-cyan-300"
      : "bg-emerald-300 text-emerald-300";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-page px-6 py-8 text-main">
      <div className="mb-3 flex w-full max-w-5xl justify-end">
        <ThemeToggle />
      </div>
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-outline bg-surface shadow-[0_30px_80px_rgba(15,23,42,0.08)] lg:grid-cols-[1fr_1.1fr]">
        <aside className="flex flex-col justify-between bg-sidebar p-8 text-white lg:p-10">
          <div>
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-semibold text-slate-900">
                A
              </div>
              <Link href="/" className="flex items-center gap-3">
                <span className="text-lg font-semibold">AuthFlow</span>
              </Link>
            </div>

            <p className="text-sm uppercase tracking-[0.22em] text-slate-300">{eyebrow}</p>
            <h1 className="mt-4 max-w-xs text-4xl font-semibold tracking-[-0.06em]">
              {title}
            </h1>
          </div>

          <div className="mt-10 space-y-4">
            {sideItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${dotClassName}`}>
                  ✓
                </div>
                <span className="text-sm text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </aside>

        <main className="flex items-center justify-center p-8 lg:p-12">
          <div className="w-full max-w-md">
            {children}

            <p className="mt-6 text-center text-sm text-muted">
              {footerText}{" "}
              <Link
                href={footerLinkHref}
                className="font-medium text-main underline-offset-4 hover:underline">
                {footerLinkLabel}
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
