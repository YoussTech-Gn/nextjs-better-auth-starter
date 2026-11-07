import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
}) {
  const { error } = await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    ...opts,
  });
  if (error) console.error("Email failed:", error);
}

export function verificationEmail(name: string, url: string) {
  return `
  <div style="background:#f6f7f9;padding:32px;font-family:Arial,Helvetica,sans-serif">
    <div style="max-width:480px;margin:auto;background:#ffffff;border-radius:12px;padding:32px;text-align:center">
      <h2 style="margin:0 0 12px;color:#111111">Welcome, ${escapeHtml(name)} 👋</h2>
      <p style="color:#555555;line-height:1.7;margin:0">
        Thanks for signing up. Click the button below to verify your email and activate your account.
      </p>
      <a href="${url}" style="display:inline-block;margin:24px 0;padding:12px 28px;background:#111111;color:#ffffff;border-radius:8px;text-decoration:none;font-weight:bold">
        Verify email
      </a>
      <p style="color:#999999;font-size:12px;line-height:1.6;margin:0">
        This link expires in 1 hour. If you didn't create an account, you can safely ignore this email.
      </p>
    </div>
  </div>`;
}
