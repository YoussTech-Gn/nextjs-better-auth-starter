"use client";

import { AuthShell } from "@/components/auth-shell";
import { signIn } from "@/utils/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    // setNeedsVerify(false);

    const { error } = await signIn.email({ email, password });

    setLoading(false);
    if (error) {
      if (error.code === "EMAIL_NOT_VERIFIED") {
        router.push(`/verifyEmail?email=${encodeURIComponent(email)}`);
        return;
      }
      setMsg(error.message ?? "Failed to sign in");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Secure access for your workspace."
      sideItems={[
        "Private session management",
        "Fast onboarding for users",
        "Protected product flows",
      ]}
      accent="cyan"
      footerText="Don’t have an account?"
      footerLinkHref="/register"
      footerLinkLabel="Create one">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted">
            Sign in
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-main">
            Welcome back
          </h2>
        </div>

        <div className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-body">
              Email
            </span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-outline bg-surface-muted px-4 py-3 text-main outline-none transition placeholder:text-muted focus:border-accent focus:bg-surface"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-body">
              Password
            </span>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-outline bg-surface-muted px-4 py-3 text-main outline-none transition placeholder:text-muted focus:border-accent focus:bg-surface"
            />
          </label>
        </div>

        {msg ? <p className="mt-4 text-sm text-rose-600">{msg}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center rounded-2xl bg-action px-4 py-3.5 text-base font-medium text-action-text transition hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </AuthShell>
  );
}
