'use client';

import Link from 'next/link';
import { useState } from 'react';

import { NavDropdown } from '@/components/layout/NavDropdown';
import type { NavItem } from '@/content';
import { stripLocale } from '@/i18n/config';

function isActive(pathname: string, link: string): boolean {
  const href = stripLocale(link);
  if (href === '/') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PrimaryNav({
  nav,
  label,
  pathname,
}: {
  nav: NavItem[];
  label: string;
  pathname: string;
}) {
  const [dismissed, setDismissed] = useState<string | null>(null);

  return (
    <nav aria-label={label} className="col-start-1 max-[1130px]:hidden">
      <ul className="flex items-center gap-[17px] text-[length:var(--header-text)] font-semibold">
        {nav.map((item) => {
          const active = isActive(pathname, item.href);
          const children = item.children ?? [];

          return (
            <li
              key={item.href}
              data-dismissed={dismissed === item.href ? '' : undefined}
              onMouseLeave={() => setDismissed(null)}
              className={children.length > 0 ? 'nav-has-dropdown relative' : undefined}
            >
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="underline-swipe -mb-[3px] inline-block pb-[4.6px] leading-[1.4] whitespace-nowrap"
              >
                {item.label}
              </Link>

              {children.length > 0 ? (
                <NavDropdown
                  items={children}
                  pathname={pathname}
                  onNavigate={() => setDismissed(item.href)}
                />
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
