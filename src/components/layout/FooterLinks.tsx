import Link from 'next/link';

export function FooterLinks({
  items,
  label,
}: {
  items: { label: string; href: string }[];
  label: string;
}) {
  return (
    <nav aria-label={label}>
      <ul className="footer-links">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="underline-swipe inline-block">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
