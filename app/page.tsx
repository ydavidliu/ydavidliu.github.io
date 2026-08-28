import type { Metadata } from 'next';
import LandingPage from '@/components/LandingPage';
import { DEFAULT_DESCRIPTION, PERSON_SCHEMA, SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Filmmaker & Researcher',
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: new URL('.', SITE_URL).toString(),
  },
  openGraph: {
    title: `${SITE_NAME} | Filmmaker & Researcher`,
    description: DEFAULT_DESCRIPTION,
    url: new URL('.', SITE_URL).toString(),
  },
};

export default function Page() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [PERSON_SCHEMA],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <LandingPage />
    </>
  );
}
