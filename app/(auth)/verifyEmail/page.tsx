"use client";

import { AuthShell } from "@/components/auth-shell";
import { authClient } from "@/utils/auth-client";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

function VerifyEmailContent() {
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const [msg, setMsg] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (cooldown === 0) return;

    const timer = window.setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [cooldown]);

  async function resend() {
    if (cooldown > 0 || sending || !email) return;

    setSending(true);
    setMsg("");

    try {
      const { error } = await authClient.sendVerificationEmail({
        email,
        callbackURL: "/dashboard",
      });

      if (error) {
        setMsg(error.message ?? "Could not send the email. Please try again.");
        return;
      }

      setMsg("Email sent. Check your inbox and spam folder.");
      setCooldown(60);
    } catch {
      setMsg("Could not send the email. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <AuthShell
      eyebrow="One last step"
      title="Verify your email to get started."
      sideItems={[
        "Open the verification link in your inbox",
        "Check your spam folder if needed",
        "The link will take you to your dashboard",
      ]}
      accent="cyan"
      footerText="Already verified?"
      footerLinkHref="/login"
      footerLinkLabel="Sign in"
    >
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
          Email verification
        </p>
        <h2 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-slate-900">
          Check your email
        </h2>
        <p className="mt-4 leading-7 text-slate-600">
          We sent a verification link to{" "}
          <strong className="break-all font-medium text-slate-900">
            {email || "your email address"}
          </strong>
          . Open it to activate your account.
        </p>

        <button
          type="button"
          onClick={resend}
          disabled={!email || sending || cooldown > 0}
          className="mt-8 flex w-full items-center justify-center rounded-2xl bg-slate-900 px-4 py-3.5 text-base font-medium text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending
            ? "Sending..."
            : cooldown > 0
              ? `Resend email in ${cooldown}s`
              : "Resend verification email"}
        </button>

        {msg ? (
          <p role="status" className="mt-4 text-center text-sm text-slate-600">
            {msg}
          </p>
        ) : null}
      </div>
    </AuthShell>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-stone-100 text-slate-600">
          Loading verification details...
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
