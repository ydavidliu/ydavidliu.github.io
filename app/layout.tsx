import type { Metadata } from 'next';
import { Courier_Prime } from 'next/font/google';
import { DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from '@/lib/site';
import './globals.css';

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-courier',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Filmmaker & Researcher`,
    template: '%s | David Yiyang Liu',
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: `${SITE_NAME} | Filmmaker & Researcher`,
    description: DEFAULT_DESCRIPTION,
    url: new URL('.', SITE_URL).toString(),
    siteName: SITE_NAME,
    locale: 'en_AU',
    type: 'website',
    images: [{ url: new URL('./researcher/david-liu-headshot-bw.jpg', SITE_URL).toString() }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Filmmaker & Researcher`,
    description: DEFAULT_DESCRIPTION,
    creator: '@daavidliu',
    images: [new URL('./researcher/david-liu-headshot-bw.jpg', SITE_URL).toString()],
  },
  alternates: {
    canonical: new URL('.', SITE_URL).toString(),
  },
  other: {
    'theme-color': '#000000',
    'format-detection': 'telephone=no',
    'og:see_also': 'https://scholar.google.com/citations?user=yoWsB_0AAAAJ&hl=en&oi=sra',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark bg-black text-white selection:bg-neutral-800 selection:text-white ${courierPrime.variable}`}
    >
      <body className="bg-black text-neutral-200 antialiased min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}


