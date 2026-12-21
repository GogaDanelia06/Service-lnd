import type { ContactInput } from './schema';

export type Composed = {
  subject: string;
  text: string;
  replyTo: string;
};

function oneLine(value: string): string {
  return value.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ').trim();
}

export function composeMessage(input: ContactInput, siteName = 'Montavia'): Composed {
  const name = oneLine(`${input.firstName} ${input.lastName}`);
  const topic = oneLine(input.subject ?? '') || 'Website enquiry';

  const lines = [
    `From:    ${name} <${input.email}>`,
    `Phone:   ${oneLine(input.phone)}`,
    `Subject: ${topic}`,
    '',
    input.message.trim(),
    '',
    `— sent from the ${siteName} contact form`,
  ];

  return {
    subject: `${siteName} — ${topic} — ${name}`,
    text: lines.join('\n'),
    replyTo: input.email,
  };
}
