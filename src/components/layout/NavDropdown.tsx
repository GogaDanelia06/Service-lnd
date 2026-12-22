import Link from 'next/link';

import type { NavItem } from '@/content';
import { stripLocale } from '@/i18n/config';

export function NavDropdown({
  items,
  pathname,
  onNavigate,
}: {
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <div data-theme="white" className="nav-dropdown absolute left-0 top-full z-20">
      <ul className="nav-dropdown__panel">
        {items.map((item) => {
          const href = stripLocale(item.href);
          const active = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                data-active={active}
                onClick={onNavigate}
                className="nav-dropdown__link"
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
