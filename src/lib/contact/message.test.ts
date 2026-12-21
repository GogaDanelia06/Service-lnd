import { describe, expect, it } from 'vitest';

import { composeMessage } from './message';

const input = {
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  phone: '+995 599 12 34 56',
  subject: 'New commission',
  message: '  We are planning a civic building in Kutaisi.  ',
  company: '',
};

describe('composeMessage', () => {
  it('puts the sender and topic in the subject', () => {
    expect(composeMessage(input).subject).toBe('Montavia — New commission — Ada Lovelace');
  });

  it('replies to the sender, not the site', () => {
    expect(composeMessage(input).replyTo).toBe('ada@example.com');
  });

  it('always carries the phone number through to the email', () => {
    expect(composeMessage(input).text).toContain('Phone:   +995 599 12 34 56');
  });

  it('trims the message body', () => {
    expect(composeMessage(input).text).toContain('We are planning a civic building in Kutaisi.');
    expect(composeMessage(input).text).not.toContain('  We are planning');
  });

  it('keeps a line break in a single-line field from forging extra lines', () => {
    const { subject, text } = composeMessage({
      ...input,
      firstName: 'Ada\r\nBcc: victim@example.com',
      phone: '12345\nSubject: Fake',
    });
    expect(subject).not.toMatch(/[\r\n]/);
    expect(text).not.toMatch(/^Bcc:/m);
    expect(text.match(/^Subject:/gm)).toHaveLength(1);
  });

  it('falls back to a generic topic when no subject is given', () => {
    const { subject } = composeMessage({ ...input, subject: '' });
    expect(subject).toBe('Montavia — Website enquiry — Ada Lovelace');
  });
});
