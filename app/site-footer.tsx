'use client';

import { usePathname } from 'next/navigation';
import { externalProps, siteLinks } from './site-links';

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  return (
    <footer className="mt-12 text-center">
      <div className="flex justify-center space-x-4 tracking-tight">
        {siteLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-gray-400 dark:text-gray-500 hover:text-blue-500 transition-colors duration-200"
            {...externalProps(link.href)}
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
