export const siteLinks = [
  { name: 'CV', href: '/cv/CV_20261130.pdf' },
  // { name: 'LinkedIn', href: '' },
  { name: 'GitHub', href: 'https://github.com/sean113x' },
  { name: 'Mail', href: 'mailto:sean113x@unist.ac.kr' },
];

// Open everything except mailto: in a new tab (the CV PDF is served from /public).
export function externalProps(href: string) {
  return href.startsWith('mailto:')
    ? {}
    : { target: '_blank', rel: 'noopener noreferrer' };
}

const linkClassName =
  'text-blue-500 hover:text-blue-700 dark:text-gray-400 hover:dark:text-gray-300';

export function ProfileLinks() {
  return (
    <p className="mt-1 mb-5 space-x-2 text-gray-800 dark:text-neutral-200 leading-[1.8]">
      {siteLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          className={linkClassName}
          {...externalProps(link.href)}
        >
          [{link.name}]
        </a>
      ))}
    </p>
  );
}
