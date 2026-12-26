import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { promises as fs } from 'fs';
import type { Dirent } from 'fs';
import path from 'path';
import ArticleShell from './article-shell';
import SiteFooter from './site-footer';
import iconLight from './icons/icon-light.png';
import iconDark from './icons/icon-dark.png';
import appleTouch from './icons/apple-touch.png';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://seongsik.foo'),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'Seongsik Hwang',
    template: '%s | Seongsik Hwang',
  },
  description:
    'Seongsik Hwang is a computer science student at UNIST working on graph mining and community search.',
  icons: {
    icon: [
      { url: iconLight.src, media: '(prefers-color-scheme: light)' },
      { url: iconDark.src, media: '(prefers-color-scheme: dark)' },
    ],
    apple: appleTouch.src,
  },
};

// Safari tints the tab bar / overscroll area from theme-color and the <html> background.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#171717' },
  ],
  colorScheme: 'light dark',
};

type PostMeta = {
  title: string;
  date: string;
};

async function getPublicPostMeta(): Promise<Record<string, PostMeta>> {
  const postsDir = path.join(process.cwd(), 'public');
  let entries: Dirent[];
  try {
    entries = await fs.readdir(postsDir, { withFileTypes: true });
  } catch {
    return {};
  }

  const result: Record<string, PostMeta> = {};

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const slug = entry.name;
    let filePath: string | null = null;

    for (const ext of ['md', 'mdx']) {
      const candidate = path.join(postsDir, slug, `page.${ext}`);
      try {
        await fs.access(candidate);
        filePath = candidate;
        break;
      } catch {
        continue;
      }
    }

    if (!filePath) continue;

    const source = await fs.readFile(filePath, 'utf8');
    const match = source.match(/^-{3}\n([\s\S]*?)\n-{3}/);
    if (!match) continue;

    const title = match[1].match(/^title:\s*(.+)$/m)?.[1]?.trim();
    const date = match[1]
      .match(/^date:\s*(.+)$/m)?.[1]
      ?.trim()
      .replace(/^['"]|['"]$/g, '');

    if (!title || !date) continue;
    result[`/public/${slug}`] = { title, date };
  }

  return result;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const posts = await getPublicPostMeta();

  return (
    <html
      lang="en"
      className={`${inter.variable} bg-white dark:bg-neutral-900`}
    >
      <body
        className={`${inter.className} font-sans antialiased tracking-tight`}
      >
        <div className="min-h-screen flex flex-col justify-between pt-8 md:pt-25 p-8 dark:bg-neutral-900 bg-white text-gray-900 dark:text-white">
          <main className="max-w-[60ch] mx-auto w-full space-y-6">
            <ArticleShell posts={posts}>{children}</ArticleShell>
          </main>
          <SiteFooter />
          <Analytics />
        </div>
      </body>
    </html>
  );
}
