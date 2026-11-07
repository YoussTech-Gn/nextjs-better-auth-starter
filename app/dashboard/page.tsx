"use client";

import Link from "next/link";
import { MetricCard } from "@/components/dashboard/metric-card";
import { signOut, useSession } from "@/utils/auth-client";
import { useRouter } from "next/navigation";

const tiles = [
  { label: "Monthly revenue", value: "$24.8k", tone: "dark" as const },
  { label: "Active users", value: "1,284", tone: "light" as const },
  { label: "Avg. conversion", value: "8.4%", tone: "soft" as const },
];

const activities = [
  "User onboarding flow improved by 12%",
  "New team member added to workspace",
  "Security audit completed successfully",
];

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-100 text-slate-700">
        Loading your dashboard...
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-100 px-6">
        <div className="rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xl font-semibold text-slate-900">You are not logged in.</p>
          <Link
            href="/login"
            className="mt-5 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            Sign in
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white">
              A
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">AuthFlow</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-slate-100 px-3 py-1.5 text-sm text-slate-600 sm:inline-block">
              {session.user.email}
            </span>
            <button
              onClick={async () => {
                await signOut();
                router.push("/login");
              }}
              className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <section className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">Overview</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h1 className="text-4xl font-semibold tracking-[-0.06em] text-slate-900">
              Welcome back, {session.user.name || "there"}
            </h1>
            <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
              New report
            </button>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {tiles.map((tile) => (
            <MetricCard key={tile.label} label={tile.label} value={tile.value} tone={tile.tone} />
          ))}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.04)]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">Recent activity</h2>
              <span className="text-sm text-slate-500">Last 7 days</span>
            </div>

            <div className="space-y-4">
              {activities.map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl bg-slate-50 p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-medium text-white">
                    {index + 1}
                  </div>
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.04)]">
              <h2 className="text-xl font-semibold text-slate-900">Account</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Name</span>
                  <span className="font-medium text-slate-900">{session.user.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Email</span>
                  <span className="font-medium text-slate-900">{session.user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span>Role</span>
                  <span className="font-medium text-slate-900">Owner</span>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_18px_45px_rgba(15,23,42,0.12)]">
              <p className="text-sm text-slate-300">This week</p>
              <div className="mt-4 flex items-end justify-between">
                <span className="text-4xl font-semibold tracking-[-0.05em]">74%</span>
                <span className="text-xs text-emerald-300">+8.2%</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
