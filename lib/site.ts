export const SITE_NAME = 'David Yiyang Liu';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ydavidliu.github.io/portfolio-website/';

export const DEFAULT_DESCRIPTION =
  'David Yiyang Liu is a filmmaker and MPhil researcher at UNSW NLP, working across narrative theory, large language models, and AI in filmmaking education.';

export const DEFAULT_KEYWORDS = [
  'David Yiyang Liu',
  'filmmaker portfolio',
  'UNSW NLP researcher',
  'narrative theory AI',
  'large language models storytelling',
  'AI filmmaking education',
  'cinematography portfolio',
  'creative technology researcher',
  'storytelling and generative AI',
];

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  jobTitle: 'Filmmaker and Researcher',
  url: SITE_URL,
  sameAs: [
    'https://scholar.google.com/citations?user=yoWsB_0AAAAJ&hl=en&oi=sra',
    'https://unswnlp.github.io/',
  ],
  knowsAbout: [
    'Narrative theory',
    'Natural language processing',
    'Large language models',
    'Storytelling',
    'AI in filmmaking education',
  ],
  affiliation: {
    '@type': 'Organization',
    name: 'UNSW NLP',
  },
};
