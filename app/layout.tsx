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
  title: 'DAVID YIYANG LIU — Filmmaker & Researcher',
  description:
    'Portfolio of David Yiyang Liu — filmmaker and MPhil researcher at UNSW NLP, working across narrative theory, LLMs, and selected film work.',
  openGraph: {
    title: 'DAVID YIYANG LIU — Filmmaker & Researcher',
    description:
      'Portfolio of David Yiyang Liu — filmmaker and MPhil researcher at UNSW NLP, working across narrative theory, LLMs, and selected film work.',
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


