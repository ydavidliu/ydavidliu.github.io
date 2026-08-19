import type { Metadata } from 'next';
import { Courier_Prime } from 'next/font/google';
import './globals.css';

const courierPrime = Courier_Prime({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-courier',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DAVID YIYANG LIU — Filmmaker',
  description: 'Portfolio of filmmaker David Yiyang Liu. Selected films, stills, and video work.',
  openGraph: {
    title: 'DAVID YIYANG LIU — Filmmaker',
    description: 'Portfolio of filmmaker David Yiyang Liu. Selected films, stills, and video work.',
    type: 'website',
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


