/**
 * ==============================================================================
 * CURRENT DISK INVENTORY OF "public/david-liu-cinematography-stills":
 * (82 stills across 12 projects with photos on disk)
 *
 * Display order: DRIFTERS, I GUESS I'LL ALWAYS HAVE YOU, THE MEDIC OF OZ,
 * FLESH AND BLOOD, MIDNIGHT FM are pinned first (in that order); the rest
 * are sorted by year, most recent first.
 *
 * - always-have-you (8 stills: 01.jpg - 08.jpg) -> I GUESS I'LL ALWAYS HAVE YOU
 * - bring-back-colour (6 stills: 01.jpg - 06.jpg) -> BRING BACK THE COLOUR
 * - medic-of-oz (10 stills: 01.jpg - 10.jpg) -> THE MEDIC OF OZ
 * - self-checkout (10 stills: 01.jpg - 10.jpg) -> SELF-CHECKOUT
 * - short-film-2024 (8 stills: 01.jpg - 08.jpg) -> DRIFTERS
 * - sitcom-pilot (4 stills: 01.jpg - 04.jpg) -> SITCOM PILOT
 * - the-last-dance (4 stills: 01.jpg - 04.jpg) -> THE LAST DANCE
 * - twenty-something (6 stills: 01.jpg - 06.jpg) -> TWENTY SOMETHING (no video link)
 * - flesh-and-blood (9 stills: 01.jpg - 09.jpg) -> FLESH AND BLOOD
 * - midnight-fm (6 stills: 01.jpg - 06.jpg) -> MIDNIGHT FM
 * - tadpole (5 stills: 01.jpg - 05.jpg) -> TADPOLE
 * - the-unanswered (6 stills: 01.jpg - 06.jpg) -> THE UNANSWERED
 * ==============================================================================
 */

export type LaurelStatus = 'winner' | 'official-selection' | 'finalist' | 'nominee';

export interface Laurel {
  status: LaurelStatus;
  /** Festival name / edition, e.g. "IFFM 2025". */
  label: string;
}

export const LAUREL_STATUS_LABEL: Record<LaurelStatus, string> = {
  winner: 'WINNER',
  'official-selection': 'SELECTION',
  finalist: 'FINALIST',
  nominee: 'NOMINEE',
};

export interface FilmProject {
  id: string;
  /** Filename prefix in public/david-liu-cinematography-stills, e.g. "self-checkout" for "self-checkout-01.jpg". Used by /api/films to match new stills on disk to their project metadata. */
  prefix: string;
  number: string;
  title: string;
  category: string;
  year: string;
  role: string;
  stills: string[];
  youtubeId?: string;
  youtubeUrl?: string;
  laurels?: Laurel[];
  description?: string;
}

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/daavidliu/',
  youtube: 'https://www.youtube.com/@davidliu821',
  linkedin: 'https://www.linkedin.com/in/david-liu-3a0a44175/',
  email: 'daavidliu@gmail.com',
};

export const FILM_PROJECTS: FilmProject[] = [
  {
    id: 'drifters-2024',
    prefix: 'short-film-2024',
    number: '01',
    title: 'DRIFTERS',
    category: 'Drama',
    year: '2024',
    role: 'Writer / Director',
    stills: [
      '/david-liu-cinematography-stills/short-film-2024-01.jpg',
      '/david-liu-cinematography-stills/short-film-2024-02.jpg',
      '/david-liu-cinematography-stills/short-film-2024-03.jpg',
      '/david-liu-cinematography-stills/short-film-2024-04.jpg',
      '/david-liu-cinematography-stills/short-film-2024-05.jpg',
      '/david-liu-cinematography-stills/short-film-2024-06.jpg',
      '/david-liu-cinematography-stills/short-film-2024-07.jpg',
      '/david-liu-cinematography-stills/short-film-2024-08.jpg',
    ],
    youtubeId: 'sig7cV5xIzc',
    youtubeUrl: 'https://www.youtube.com/watch?v=sig7cV5xIzc',
    laurels: [
      { status: 'winner', label: 'IFFM 2025' },
      { status: 'nominee', label: 'AUYFF 2026' },
    ],
    description: "During a coastal road trip, a young girl's desire to swim in the ocean is constantly thwarted by her mother's overprotectiveness — these might be the last moments they spend together before they're separated.",
  },
  {
    id: 'always-have-you',
    prefix: 'always-have-you',
    number: '02',
    title: "I GUESS I'LL ALWAYS HAVE YOU",
    category: 'Drama',
    year: '2025',
    role: 'Director',
    stills: [
      '/david-liu-cinematography-stills/always-have-you-01.jpg',
      '/david-liu-cinematography-stills/always-have-you-02.jpg',
      '/david-liu-cinematography-stills/always-have-you-03.jpg',
      '/david-liu-cinematography-stills/always-have-you-04.jpg',
      '/david-liu-cinematography-stills/always-have-you-05.jpg',
      '/david-liu-cinematography-stills/always-have-you-06.jpg',
      '/david-liu-cinematography-stills/always-have-you-07.jpg',
      '/david-liu-cinematography-stills/always-have-you-08.jpg',
    ],
    youtubeId: '7y8DT5hG_Gk',
    youtubeUrl: 'https://www.youtube.com/watch?v=7y8DT5hG_Gk',
    laurels: [
      { status: 'winner', label: 'REELISE 2025' },
      { status: 'winner', label: 'IFFY 2025' },
    ],
    description: 'A short film about the experience of holding onto someone you love.',
  },
  {
    id: 'medic-of-oz',
    prefix: 'medic-of-oz',
    number: '03',
    title: 'THE MEDIC OF OZ',
    category: 'Documentary',
    year: '2023',
    role: 'Director',
    stills: [
      '/david-liu-cinematography-stills/medic-of-oz-01.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-02.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-03.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-04.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-05.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-06.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-07.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-08.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-09.jpg',
      '/david-liu-cinematography-stills/medic-of-oz-10.jpg',
    ],
    youtubeId: 'n4yoFInnrRI',
    youtubeUrl: 'https://www.youtube.com/watch?v=n4yoFInnrRI',
    description: 'A short film about the experience of putting on a musical.',
  },
  {
    id: 'flesh-and-blood',
    prefix: 'flesh-and-blood',
    number: '04',
    title: 'FLESH AND BLOOD',
    category: 'Drama',
    year: '2024',
    role: 'Writer / Director',
    stills: [
      '/david-liu-cinematography-stills/flesh-and-blood-01.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-02.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-03.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-04.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-05.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-06.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-07.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-08.jpg',
      '/david-liu-cinematography-stills/flesh-and-blood-09.jpg',
    ],
    youtubeId: 'wA_7zXO8uQo',
    youtubeUrl: 'https://www.youtube.com/watch?v=wA_7zXO8uQo',
    laurels: [{ status: 'finalist', label: 'TAKE48 2024' }],
    description: 'Made in 48 hours for the TAKE48 challenge, built around the mandatory theme elements: a watermelon, the line "I thought you should know," and an extreme close-up shot.',
  },
  {
    id: 'midnight-fm',
    prefix: 'midnight-fm',
    number: '05',
    title: 'MIDNIGHT FM',
    category: 'Thriller',
    year: '2022',
    role: 'Writer / Director',
    stills: [
      '/david-liu-cinematography-stills/midnight-fm-01.jpg',
      '/david-liu-cinematography-stills/midnight-fm-02.jpg',
      '/david-liu-cinematography-stills/midnight-fm-03.jpg',
      '/david-liu-cinematography-stills/midnight-fm-04.jpg',
      '/david-liu-cinematography-stills/midnight-fm-05.jpg',
      '/david-liu-cinematography-stills/midnight-fm-06.jpg',
    ],
    youtubeId: '0c2yMQ5tHHc',
    youtubeUrl: 'https://www.youtube.com/watch?v=0c2yMQ5tHHc',
    description: 'Made for UNSW Screen Production I, Term 2, 2022.',
  },
  {
    id: 'twenty-something',
    prefix: 'twenty-something',
    number: '06',
    title: 'TWENTY SOMETHING',
    category: 'Drama',
    year: '2024',
    role: 'Cinematographer',
    stills: [
      '/david-liu-cinematography-stills/twenty-something-01.jpg',
      '/david-liu-cinematography-stills/twenty-something-02.jpg',
      '/david-liu-cinematography-stills/twenty-something-03.jpg',
      '/david-liu-cinematography-stills/twenty-something-04.jpg',
      '/david-liu-cinematography-stills/twenty-something-05.jpg',
      '/david-liu-cinematography-stills/twenty-something-06.jpg',
    ],
    description: 'A short film about the experience of your twenties.',
  },
  {
    id: 'self-checkout',
    prefix: 'self-checkout',
    number: '07',
    title: 'SELF-CHECKOUT',
    category: 'Drama',
    year: '2023',
    role: 'Cinematographer',
    stills: [
      '/david-liu-cinematography-stills/self-checkout-01.jpg',
      '/david-liu-cinematography-stills/self-checkout-02.jpg',
      '/david-liu-cinematography-stills/self-checkout-03.jpg',
      '/david-liu-cinematography-stills/self-checkout-04.jpg',
      '/david-liu-cinematography-stills/self-checkout-05.jpg',
      '/david-liu-cinematography-stills/self-checkout-06.jpg',
      '/david-liu-cinematography-stills/self-checkout-07.jpg',
      '/david-liu-cinematography-stills/self-checkout-08.jpg',
      '/david-liu-cinematography-stills/self-checkout-09.jpg',
      '/david-liu-cinematography-stills/self-checkout-10.jpg',
    ],
    youtubeId: 'O6vxLgl5uZM',
    youtubeUrl: 'https://www.youtube.com/watch?v=O6vxLgl5uZM',
    laurels: [
      { status: 'official-selection', label: 'Cheap Queens' },
      { status: 'official-selection', label: 'Coming of Age' },
    ],
    description: 'A short film about the experience of growing up and finding who you want to be.',
  },
  {
    id: 'bring-back-colour',
    prefix: 'bring-back-colour',
    number: '08',
    title: 'BRING BACK THE COLOUR',
    category: 'Action / Romance',
    year: '2023',
    role: 'Cinematographer',
    stills: [
      '/david-liu-cinematography-stills/bring-back-colour-01.jpg',
      '/david-liu-cinematography-stills/bring-back-colour-02.jpg',
      '/david-liu-cinematography-stills/bring-back-colour-03.jpg',
      '/david-liu-cinematography-stills/bring-back-colour-04.jpg',
      '/david-liu-cinematography-stills/bring-back-colour-05.jpg',
      '/david-liu-cinematography-stills/bring-back-colour-06.jpg',
    ],
    youtubeId: 'W3BVjiIsf-U',
    youtubeUrl: 'https://www.youtube.com/watch?v=W3BVjiIsf-U',
    description: "An action-romance short film: Ved's thirst for revenge is interrupted when he reunites with the love of his life.",
  },
  {
    id: 'the-last-dance',
    prefix: 'the-last-dance',
    number: '09',
    title: 'THE LAST DANCE',
    category: 'Thriller',
    year: '2023',
    role: 'Cinematographer',
    stills: [
      '/david-liu-cinematography-stills/the-last-dance-01.jpg',
      '/david-liu-cinematography-stills/the-last-dance-02.jpg',
      '/david-liu-cinematography-stills/the-last-dance-03.jpg',
      '/david-liu-cinematography-stills/the-last-dance-04.jpg',
    ],
    youtubeId: 'NcMxXioiBM0',
    youtubeUrl: 'https://www.youtube.com/watch?v=NcMxXioiBM0',
    laurels: [{ status: 'finalist', label: 'TAKE48 2023' }],
    description: 'A short film about the experience of one last night.',
  },
  {
    id: 'tadpole',
    prefix: 'tadpole',
    number: '10',
    title: 'TADPOLE',
    category: 'Comedy / Drama',
    year: '2023',
    role: 'Writer / Director',
    stills: [
      '/david-liu-cinematography-stills/tadpole-01.jpg',
      '/david-liu-cinematography-stills/tadpole-02.jpg',
      '/david-liu-cinematography-stills/tadpole-03.jpg',
      '/david-liu-cinematography-stills/tadpole-04.jpg',
      '/david-liu-cinematography-stills/tadpole-05.jpg',
    ],
    laurels: [{ status: 'finalist', label: 'SF3 2023' }],
    description: 'An angsty school boy misses his train to look for cigarettes in the city. He loses his backpack and the means to return home. A coming of age story of smoking, brooding and incessantly slipping over.',
  },
  {
    id: 'sitcom-pilot',
    prefix: 'sitcom-pilot',
    number: '11',
    title: 'SITCOM PILOT',
    category: 'Comedy',
    year: '2022',
    role: 'Cinematographer',
    stills: [
      '/david-liu-cinematography-stills/sitcom-pilot-01.jpg',
      '/david-liu-cinematography-stills/sitcom-pilot-02.jpg',
      '/david-liu-cinematography-stills/sitcom-pilot-03.jpg',
      '/david-liu-cinematography-stills/sitcom-pilot-04.jpg',
    ],
    youtubeId: 'UMlfsNQD6Ac',
    youtubeUrl: 'https://www.youtube.com/watch?v=UMlfsNQD6Ac',
    description: 'A short film about the experience of an awkward sitcom family.',
  },
  {
    id: 'the-unanswered',
    prefix: 'the-unanswered',
    number: '12',
    title: 'THE UNANSWERED',
    category: 'Horror',
    year: '2021',
    role: 'Writer / Director',
    stills: [
      '/david-liu-cinematography-stills/the-unanswered-01.jpg',
      '/david-liu-cinematography-stills/the-unanswered-02.jpg',
      '/david-liu-cinematography-stills/the-unanswered-03.jpg',
      '/david-liu-cinematography-stills/the-unanswered-04.jpg',
      '/david-liu-cinematography-stills/the-unanswered-05.jpg',
      '/david-liu-cinematography-stills/the-unanswered-06.jpg',
    ],
    laurels: [{ status: 'finalist', label: 'Black Snapper 2023' }],
    description: 'A short film about the experience of being alone.',
  },
];
