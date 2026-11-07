"use client";

import { AuthShell } from "@/components/auth-shell";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signUp } from "@/utils/auth-client";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const { data, error } = await signUp.email({
      name,
      email,
      password,
      callbackURL: "/dashboard",
    });

    if (error) {
      if (error.code === "EMAIL_NOT_VERIFIED") {
        router.push(`/verifyEmail?email=${encodeURIComponent(email)}`);
        return;
      }
      setMsg(error.message ?? "Failed to sign up");
      return;
    }

    setMsg(`Account created for ${data?.user.email}`);
    setName("");
    setEmail("");
    setPassword("");
    router.push("/dashboard");
  }

  return (
    <AuthShell
      eyebrow="Create account"
      title="Build a safer start for your product."
      sideItems={[
        "Create user accounts in minutes",
        "Design secure onboarding flows",
        "Protect sensitive dashboard access",
      ]}
      accent="slate"
      footerText="Already have an account?"
      footerLinkHref="/login"
      footerLinkLabel="Sign in">
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
            Sign up
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-slate-900">
            Get started
          </h2>
        </div>

        <div className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Full name
            </span>
            <input
              type="text"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Email
            </span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">
              Password
            </span>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white"
            />
          </label>
        </div>

        {msg ? <p className="mt-4 text-sm text-rose-500">{msg}</p> : null}

        <button
          type="submit"
          className="mt-6 flex w-full items-center justify-center rounded-2xl bg-slate-900 px-4 py-3.5 text-base font-medium text-white transition hover:bg-slate-700">
          Create account
        </button>
      </form>
    </AuthShell>
  );
}
