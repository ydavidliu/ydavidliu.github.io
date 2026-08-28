import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/site';
import ResearcherClient from '@/components/ResearcherClient';

export const metadata: Metadata = {
  title: 'Researcher Profile',
  description:
    'Research profile of David Yiyang Liu, covering narrative theory, natural language processing, large language models, and AI-driven filmmaking education.',
  alternates: {
    canonical: new URL('./researcher', SITE_URL).toString(),
  },
  openGraph: {
    title: 'David Yiyang Liu | Researcher Profile',
    description:
      'Research profile of David Yiyang Liu, covering narrative theory, natural language processing, large language models, and AI-driven filmmaking education.',
    url: new URL('./researcher', SITE_URL).toString(),
  },
};

export default function ResearcherPage() {
  return <ResearcherClient />;
}
