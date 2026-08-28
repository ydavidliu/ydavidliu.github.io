import type { Metadata } from 'next';
import { getFilmProjects } from '@/lib/getFilmProjects';
import PortfolioClient from '@/components/PortfolioClient';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Filmmaker Portfolio',
  description:
    'Selected film work by David Yiyang Liu, spanning directing, cinematography, narrative cinema, and visual storytelling projects.',
  alternates: {
    canonical: new URL('./filmmaker', SITE_URL).toString(),
  },
  openGraph: {
    title: `${SITE_NAME} | Filmmaker Portfolio`,
    description:
      'Selected film work by David Yiyang Liu, spanning directing, cinematography, narrative cinema, and visual storytelling projects.',
    url: new URL('./filmmaker', SITE_URL).toString(),
  },
};

export default function PortfolioPage() {
  const films = getFilmProjects();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'David Yiyang Liu | Filmmaker Portfolio',
    description:
      'Selected film work by David Yiyang Liu, spanning directing, cinematography, narrative cinema, and visual storytelling projects.',
    url: new URL('./filmmaker', SITE_URL).toString(),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: films.map((film, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: new URL(`./filmmaker#${film.id}`, SITE_URL).toString(),
        name: film.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <PortfolioClient initialFilms={films} />
    </>
  );
}
