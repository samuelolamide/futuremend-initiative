import nodemailer from 'nodemailer';

export async function verifyTurnstile(token, secret, fetchImpl = fetch) {
  if (!secret) return true;
  if (!token || typeof token !== 'string') return false;

  const body = new URLSearchParams({ secret, response: token });
  const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!res.ok) return false;
  const data = await res.json();
  return data.success === true;
}

export function smtpOptions(env = process.env) {
  const port = Number(env.SMTP_PORT || 587);
  // Port 465 uses implicit TLS; SMTP_SECURE lets you override that explicitly.
  const secure =
    env.SMTP_SECURE === undefined || env.SMTP_SECURE === ''
      ? port === 465
      : /^(1|true|yes)$/i.test(String(env.SMTP_SECURE).trim());

  return {
    host: env.SMTP_HOST,
    port,
    secure,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
  };
}

export async function deliverContact(value, env = process.env) {
  if (env.SMTP_HOST) {
    if (env.SMTP_USER && !env.SMTP_PASS) {
      const err = new Error('SMTP_PASS is not set. Add your Gmail App Password to .env.');
      err.code = 'DELIVERY_NOT_CONFIGURED';
      throw err;
    }

    const transport = nodemailer.createTransport(smtpOptions(env));

    await transport.sendMail({
      from: env.SMTP_FROM || env.SMTP_USER || 'no-reply@localhost',
      to: env.CONTACT_EMAIL,
      replyTo: value.email,
      subject: `[FutureMend] ${value.interest} enquiry from ${value.name}`,
      text: [
        `Name: ${value.name}`,
        `Email: ${value.email}`,
        `Interest: ${value.interest}`,
        '',
        value.message,
      ].join('\n'),
    });
    return { deliveryMode: 'smtp' };
  }

  if (env.NODE_ENV === 'production') {
    const err = new Error('Contact delivery is not configured. Set SMTP_* and CONTACT_EMAIL in .env.');
    err.code = 'DELIVERY_NOT_CONFIGURED';
    throw err;
  }

  console.info('[contact:dev-log] New submission (not sent):', {
    name: value.name,
    email: value.email,
    interest: value.interest,
    messageLength: value.message.length,
  });
  return { deliveryMode: 'development-log' };
}
