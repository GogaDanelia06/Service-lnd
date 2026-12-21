import nodemailer from 'nodemailer';

import { composeMessage } from './message';
import type { ContactInput } from './schema';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const TIMEOUT_MS = 10_000;

async function viaSmtp(input: ContactInput): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_TO;
  if (!host || !user || !pass || !to) return false;

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transport = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    requireTLS: true,
    tls: { minVersion: 'TLSv1.2' },
    auth: { user, pass },
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  const { subject, text, replyTo } = composeMessage(input);
  await transport.sendMail({
    from: process.env.CONTACT_FROM ?? user,
    to: to.split(',').map((address) => address.trim()),
    replyTo,
    subject,
    text,
  });
  return true;
}

async function viaResend(input: ContactInput): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return false;

  const { subject, text, replyTo } = composeMessage(input);

  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((address) => address.trim()),
      reply_to: replyTo,
      subject,
      text,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}`);
  }
  return true;
}

async function viaWebhook(input: ContactInput): Promise<boolean> {
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) return false;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
  return true;
}

export async function deliver(input: ContactInput): Promise<void> {
  if (await viaSmtp(input)) return;
  if (await viaResend(input)) return;
  if (await viaWebhook(input)) return;

  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'No contact transport configured. Set SMTP_HOST + SMTP_USER + SMTP_PASS + CONTACT_TO, RESEND_API_KEY + CONTACT_TO + CONTACT_FROM, or CONTACT_WEBHOOK_URL.',
    );
  }

  console.info('[contact] no transport configured — logged only', composeMessage(input).text);
}
