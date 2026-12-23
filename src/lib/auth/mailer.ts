import 'server-only';

/**
 * Mailer abstraction. With RESEND_API_KEY set, mail goes through Resend.
 * Without it, links are logged server-side (development) — the interface is
 * stable either way so a real provider drops in via env vars only.
 */

interface Mail {
  to: string;
  subject: string;
  text: string;
}

async function send(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM || 'Mathematics of Cryptography <no-reply@example.com>';
  if (!key) {
    console.warn(`[mailer:no-provider] to=${mail.to} subject=${mail.subject}\n${mail.text}`);
    return false;
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: mail.to, subject: mail.subject, text: mail.text }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

function baseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'http://localhost:3000';
}

export async function sendVerificationEmail(to: string, token: string): Promise<boolean> {
  const url = `${baseUrl()}/verify-email?token=${token}`;
  return send({
    to,
    subject: 'Verify your Mathematics of Cryptography account',
    text: `Verify your account by opening this link (valid 24 hours):\n\n${url}\n`,
  });
}

export async function sendPasswordResetEmail(to: string, token: string): Promise<boolean> {
  const url = `${baseUrl()}/reset-password?token=${token}`;
  return send({
    to,
    subject: 'Reset your Mathematics of Cryptography password',
    text: `Reset your password by opening this link (valid 1 hour). If you did not request this, ignore it:\n\n${url}\n`,
  });
}
