'use server';

import { headers } from 'next/headers';

import { getContent } from '@/content';
import { defaultLocale, isLocale } from '@/i18n/config';

import { deliver } from './deliver';
import { allowSubmission } from './rate-limit';
import { contactSchema } from './schema';
import type { ContactField, ContactState } from './state';

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = formData.get('locale');
  const locale = typeof raw === 'string' && isLocale(raw) ? raw : defaultLocale;
  const t = getContent(locale).ui.form;

  if (formData.get('company')) {
    return { status: 'success', message: t.thanks };
  }

  const text = (key: ContactField) => {
    const value = formData.get(key);
    return typeof value === 'string' ? value : '';
  };
  const values: NonNullable<ContactState['values']> = {
    firstName: text('firstName'),
    lastName: text('lastName'),
    email: text('email'),
    phone: text('phone'),
    subject: text('subject'),
    message: text('message'),
  };

  const parsed = contactSchema(t.errors).safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    company: formData.get('company'),
  });

  if (!parsed.success) {
    const fieldErrors: NonNullable<ContactState['fieldErrors']> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as ContactField | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: 'error', message: t.checkFields, fieldErrors, values };
  }

  const forwardedFor = (await headers()).get('x-forwarded-for');
  const visitor = forwardedFor?.split(',')[0]?.trim() || 'unknown';
  if (!allowSubmission(visitor)) {
    return { status: 'error', message: t.tooMany, values };
  }

  try {
    await deliver(parsed.data);
  } catch (error) {
    console.error('[contact] delivery failed:', error instanceof Error ? error.message : 'unknown');
    return { status: 'error', message: t.deliveryFailed, values };
  }

  return { status: 'success', message: t.thanks };
}
