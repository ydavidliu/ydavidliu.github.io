import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from '@/lib/site';
import ResearcherClient from '@/components/ResearcherClient';
import { PUBLICATIONS, RESEARCHER_INFO, RESEARCH_LINKS } from '@/lib/publications-data';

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
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: RESEARCHER_INFO.name,
        jobTitle: RESEARCHER_INFO.title,
        affiliation: {
          '@type': 'Organization',
          name: RESEARCHER_INFO.affiliation,
        },
        worksFor: {
          '@type': 'Organization',
          name: RESEARCHER_INFO.group,
        },
        url: SITE_URL,
        sameAs: [RESEARCH_LINKS.googleScholar, RESEARCH_LINKS.unswNlpGroup],
        knowsAbout: [
          'Narrative theory',
          'Natural language processing',
          'Large language models',
          'Storytelling',
          'AI in filmmaking education',
        ],
      },
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        description:
          'Portfolio and research profile for David Yiyang Liu, spanning narrative theory, AI, and filmmaking.',
      },
      {
        '@type': 'CollectionPage',
        name: 'David Yiyang Liu | Researcher Profile',
        description:
          'Research profile of David Yiyang Liu, covering narrative theory, natural language processing, large language models, and AI-driven filmmaking education.',
        url: new URL('./researcher', SITE_URL).toString(),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: PUBLICATIONS.map((publication, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: publication.title,
            url: publication.link ?? new URL('./researcher', SITE_URL).toString(),
            description: publication.abstract,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ResearcherClient />
    </>
  );
}
