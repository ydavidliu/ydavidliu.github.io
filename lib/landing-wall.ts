import { FILM_PROJECTS } from '@/lib/data';
import {
  EXPERIENCE,
  ONGOING_WORK,
  PUBLICATIONS,
  RECOGNITION,
  RESEARCH_TRAJECTORY,
  RESEARCHER_INFO,
  THESIS,
} from '@/lib/publications-data';

export type Realm = 'film' | 'research' | 'both';

type BaseCard = {
  id: string;
  realm: Realm;
  href: '/filmmaker' | '/researcher';
};

export type LandingCard =
  | (BaseCard & {
      kind: 'still';
      src: string;
      width?: number;
      height?: number;
      title: string;
      meta: string;
    })
  | (BaseCard & {
      kind: 'publication';
      number: string;
      title: string;
      authors: string;
      venue: string;
      year: string;
      type: string;
      theme: string;
      abstract?: string;
    })
  | (BaseCard & { kind: 'quote'; label: string; text: string })
  | (BaseCard & { kind: 'laurel'; film: string; status: string; festival: string })
  | (BaseCard & { kind: 'portrait'; src: string; name: string; caption: string })
  | (BaseCard & {
      kind: 'thesis';
      title: string;
      description: string;
      supervisors: string[];
    })
  | (BaseCard & { kind: 'film-title'; title: string; role: string; year: string; category: string })
  | (BaseCard & { kind: 'ongoing'; title: string; description: string })
  | (BaseCard & {
      kind: 'recognition';
      title: string;
      intro: string;
      items: { title: string; org: string; year: string }[];
    })
  | (BaseCard & {
      kind: 'roles';
      title: string;
      intro: string;
      items: {
        title: string;
        org: string;
        year: string;
        description: string;
        bullets?: string[];
      }[];
    })
  | (BaseCard & { kind: 'bio'; title: string; paragraphs: string[] });

export type ColumnVisibility = 'always' | 'md' | 'lg';

export type ColumnSkin = 'reel' | 'terminal';

export type LandingColumn = {
  id: string;
  direction: 'up' | 'down';
  duration: number;
  visibility: ColumnVisibility;
  skin: ColumnSkin;
  cards: LandingCard[];
};

function filmById(id: string) {
  return FILM_PROJECTS.find((project) => project.id === id);
}

/**
 * Downscaled copies of the stills the landing-wall film reel actually uses, generated once
 * with `sips -Z 640` into public/david-liu-cinematography-stills/landing-thumbs/. The full-res
 * originals stay untouched for the /filmmaker gallery lightbox (components/PortfolioClient.tsx),
 * which needs full resolution. Dimensions here let the reel <img> reserve its box before load.
 */
const STILL_THUMBNAILS: Record<string, { width: number; height: number }> = {
  'short-film-2024-01.jpg': { width: 640, height: 360 },
  'short-film-2024-02.jpg': { width: 640, height: 360 },
  'short-film-2024-03.jpg': { width: 640, height: 360 },
  'short-film-2024-04.jpg': { width: 640, height: 360 },
  'short-film-2024-05.jpg': { width: 640, height: 360 },
  'short-film-2024-06.jpg': { width: 640, height: 360 },
  'short-film-2024-07.jpg': { width: 640, height: 360 },
  'short-film-2024-08.jpg': { width: 640, height: 360 },
  'always-have-you-01.jpg': { width: 640, height: 426 },
  'always-have-you-02.jpg': { width: 640, height: 426 },
  'always-have-you-03.jpg': { width: 640, height: 426 },
  'always-have-you-04.jpg': { width: 640, height: 426 },
  'always-have-you-05.jpg': { width: 640, height: 426 },
  'always-have-you-06.jpg': { width: 640, height: 426 },
  'always-have-you-07.jpg': { width: 640, height: 426 },
  'always-have-you-08.jpg': { width: 640, height: 426 },
  'flesh-and-blood-01.jpg': { width: 640, height: 360 },
  'flesh-and-blood-02.jpg': { width: 640, height: 360 },
  'flesh-and-blood-03.jpg': { width: 640, height: 360 },
  'flesh-and-blood-04.jpg': { width: 640, height: 360 },
  'flesh-and-blood-05.jpg': { width: 640, height: 360 },
  'flesh-and-blood-06.jpg': { width: 640, height: 360 },
  'flesh-and-blood-07.jpg': { width: 640, height: 360 },
  'flesh-and-blood-08.jpg': { width: 640, height: 360 },
  'flesh-and-blood-09.jpg': { width: 640, height: 360 },
  'midnight-fm-01.jpg': { width: 640, height: 360 },
  'midnight-fm-02.jpg': { width: 640, height: 360 },
  'midnight-fm-03.jpg': { width: 640, height: 360 },
  'midnight-fm-04.jpg': { width: 640, height: 360 },
  'midnight-fm-05.jpg': { width: 640, height: 360 },
  'midnight-fm-06.jpg': { width: 640, height: 360 },
  'medic-of-oz-01.jpg': { width: 640, height: 338 },
  'medic-of-oz-02.jpg': { width: 640, height: 337 },
  'medic-of-oz-03.jpg': { width: 640, height: 337 },
  'medic-of-oz-04.jpg': { width: 640, height: 337 },
  'medic-of-oz-05.jpg': { width: 640, height: 337 },
  'medic-of-oz-06.jpg': { width: 640, height: 337 },
  'medic-of-oz-07.jpg': { width: 640, height: 337 },
  'medic-of-oz-08.jpg': { width: 640, height: 337 },
  'medic-of-oz-09.jpg': { width: 640, height: 337 },
  'medic-of-oz-10.jpg': { width: 640, height: 337 },
  'the-last-dance-01.jpg': { width: 640, height: 480 },
  'the-last-dance-02.jpg': { width: 640, height: 480 },
  'the-last-dance-03.jpg': { width: 640, height: 480 },
  'the-last-dance-04.jpg': { width: 640, height: 480 },
  'tadpole-01.jpg': { width: 640, height: 360 },
  'tadpole-02.jpg': { width: 640, height: 360 },
  'tadpole-03.jpg': { width: 640, height: 360 },
  'tadpole-04.jpg': { width: 640, height: 360 },
  'tadpole-05.jpg': { width: 640, height: 360 },
  'self-checkout-01.jpg': { width: 640, height: 465 },
  'self-checkout-02.jpg': { width: 640, height: 338 },
  'self-checkout-03.jpg': { width: 640, height: 338 },
  'self-checkout-04.jpg': { width: 640, height: 468 },
  'self-checkout-05.jpg': { width: 640, height: 338 },
  'self-checkout-06.jpg': { width: 640, height: 467 },
  'self-checkout-07.jpg': { width: 640, height: 458 },
  'self-checkout-08.jpg': { width: 640, height: 338 },
  'self-checkout-09.jpg': { width: 640, height: 338 },
  'self-checkout-10.jpg': { width: 640, height: 338 },
  'the-unanswered-01.jpg': { width: 640, height: 360 },
  'the-unanswered-02.jpg': { width: 640, height: 360 },
  'the-unanswered-03.jpg': { width: 640, height: 360 },
  'the-unanswered-04.jpg': { width: 640, height: 360 },
  'the-unanswered-05.jpg': { width: 640, height: 360 },
  'the-unanswered-06.jpg': { width: 640, height: 360 },
};

function still(
  filmId: string,
  stillIndex: number,
  cardId: string,
): Extract<LandingCard, { kind: 'still' }> | null {
  const film = filmById(filmId);
  const src = film?.stills[stillIndex];
  if (!film || !src) return null;
  const filename = src.split('/').pop() ?? '';
  const thumb = STILL_THUMBNAILS[filename];
  return {
    id: cardId,
    realm: 'film',
    href: '/filmmaker',
    kind: 'still',
    src: thumb ? src.replace('/david-liu-cinematography-stills/', '/david-liu-cinematography-stills/landing-thumbs/') : src,
    width: thumb?.width,
    height: thumb?.height,
    title: film.title,
    meta: `${film.role} · ${film.year}`,
  };
}

function compact<T>(items: (T | null | undefined)[]): T[] {
  return items.filter((item): item is T => item != null);
}

/** All of a film's stills, in order, so the reel plays through one movie before cutting to the next. */
function allStills(filmId: string): Extract<LandingCard, { kind: 'still' }>[] {
  const film = filmById(filmId);
  if (!film) return [];
  return compact(
    film.stills.map((_, index) => still(filmId, index, `still-${filmId}-${index}`)),
  );
}

const publications = PUBLICATIONS.map((publication) => ({
  id: `pub-${publication.id}`,
  realm: 'research' as const,
  href: '/researcher' as const,
  kind: 'publication' as const,
  number: publication.number,
  title: publication.title,
  authors: publication.authors,
  venue: publication.venue,
  year: publication.year,
  type: publication.type,
  theme: publication.theme,
  abstract: publication.abstract,
}));

const recognition = {
  id: 'recognition',
  realm: 'research' as const,
  href: '/researcher' as const,
  kind: 'recognition' as const,
  title: 'Scholarships & recognition',
  intro: `Awards supporting the MPhil at ${RESEARCHER_INFO.affiliation}, in the ${RESEARCHER_INFO.group} group.`,
  items: RECOGNITION.map((item) => ({
    title: item.title,
    org: item.org,
    year: item.year,
  })),
};

const roles = {
  id: 'roles',
  realm: 'research' as const,
  href: '/researcher' as const,
  kind: 'roles' as const,
  title: 'Appointments',
  intro: 'Teaching and part-time engineering work alongside the MPhil.',
  items: EXPERIENCE.map((item) => ({
    title: item.role,
    org: item.org,
    year: item.period,
    description: item.description,
    bullets: item.bullets,
  })),
};

export const LANDING_COLUMNS: LandingColumn[] = [
  {
    id: 'col-film-left',
    direction: 'up',
    duration: 540,
    visibility: 'always',
    skin: 'reel',
    cards: [
      ...allStills('drifters-2024'),
      ...allStills('always-have-you'),
      ...allStills('flesh-and-blood'),
      ...allStills('midnight-fm'),
    ],
  },
  {
    id: 'col-research-left',
    direction: 'up',
    duration: 78,
    visibility: 'md',
    skin: 'terminal',
    cards: compact([
      publications[0],
      {
        id: 'bio',
        realm: 'research',
        href: '/researcher',
        kind: 'bio',
        title: `${RESEARCHER_INFO.title} · ${RESEARCHER_INFO.group}`,
        paragraphs: RESEARCHER_INFO.bio,
      },
      {
        id: 'thesis',
        realm: 'research',
        href: '/researcher',
        kind: 'thesis',
        title: THESIS.title,
        description: THESIS.description,
        supervisors: THESIS.supervisors,
      },
      publications[1],
      ONGOING_WORK[0]
        ? {
            id: 'ongoing-narraneurons',
            realm: 'research' as const,
            href: '/researcher' as const,
            kind: 'ongoing' as const,
            title: ONGOING_WORK[0].title,
            description: ONGOING_WORK[0].description,
          }
        : null,
      {
        id: 'quote-trajectory',
        realm: 'research',
        href: '/researcher',
        kind: 'quote',
        label: 'Research',
        text: RESEARCH_TRAJECTORY,
      },
    ]),
  },
  {
    id: 'col-research-right',
    direction: 'up',
    duration: 74,
    visibility: 'always',
    skin: 'terminal',
    cards: compact([
      publications[2],
      publications[3],
      recognition,
      roles,
    ]),
  },
  {
    id: 'col-film-right',
    direction: 'up',
    duration: 740,
    visibility: 'md',
    skin: 'reel',
    cards: [
      ...allStills('medic-of-oz'),
      ...allStills('the-last-dance'),
      ...allStills('tadpole'),
      ...allStills('self-checkout'),
      ...allStills('the-unanswered'),
    ],
  },
];

export type ScriptBeatKind = 'transition' | 'scene' | 'action' | 'character' | 'dialogue';

export type ScriptBeat = {
  kind: ScriptBeatKind;
  text: string;
};

export const TYPEWRITER_BEATS: ScriptBeat[] = [
  { kind: 'transition', text: 'FADE IN:' },

  { kind: 'scene', text: 'INT. UNSW NLP LAB — NIGHT' },
  {
    kind: 'action',
    text: 'A cursor blinks on a black terminal. Film stills are pinned above a stack of annotated papers — narratology on one side, transformer diagrams on the other.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'I study large language models as computational models of narrative.' },
  {
    kind: 'action',
    text: "The thesis title glows on the monitor: THE STORYTELLING MACHINE — LLMs as Computational Models of Narrative.",
  },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'Supervised by Dr Aditya Joshi, Professor Paul Dawson, and Dr Sebastian Sequoiah-Grayson.',
  },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'EXT. COASTAL ROAD — DAY' },
  {
    kind: 'action',
    text: "A young girl breaks for the surf. Her mother follows a few steps behind, always calling her back before the water reaches her ankles.",
  },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: 'DRIFTERS. Written and directed by David Liu, 2024.' },
  {
    kind: 'action',
    text: "These might be the last moments this mother and daughter spend together before they're separated for good.",
  },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: 'Winner, IFFM 2025. Official Nominee, AUYFF 2026.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. CONFERENCE HALL — DAY' },
  {
    kind: 'action',
    text: 'A slide locks into place: NARRATIVE THEORY-DRIVEN LLM METHODS FOR AUTOMATIC STORY GENERATION AND UNDERSTANDING — A SURVEY.',
  },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'With Aditya Joshi and Paul Dawson. Published in Artificial Intelligence Review (Springer), 2026.',
  },
  {
    kind: 'action',
    text: 'He clicks forward. A finding, underlined: narrative sources extend well beyond literature — but generation still lags behind theory.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'Theoretical synthesis is achievable. Non-fiction narrative barely gets touched.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. CONFERENCE HALL — DAY (CONTINUOUS)' },
  { kind: 'action', text: 'A second slide locks: RETELL, REWARD, REPEAT. The room goes quiet.' },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'With Xanthe Muston, Dipankar Srirag, Aditya Joshi, Paul Dawson, and Sebastian Sequoiah-Grayson. Proceedings of INLG 2026.',
  },
  {
    kind: 'action',
    text: 'On screen: RRR trains against the TimeTravel dataset, extended with human-annotated narrative stages. No reference outputs — the signal comes from d-RLAIF.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'It beats the few-shot and supervised fine-tuning baselines on logic, rationality, completeness.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. TRAIN CARRIAGE — NIGHT' },
  {
    kind: 'action',
    text: 'Two figures hold the overhead rail as the carriage sways. City lights smear across the glass behind them.',
  },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: "I GUESS I'LL ALWAYS HAVE YOU. Directed by David Liu, 2025." },
  { kind: 'action', text: 'A short film about the experience of holding onto someone you love.' },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: 'Winner, REELISE 2025. Winner, IFFY 2025.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. UNSW NLP LAB — NIGHT' },
  {
    kind: 'action',
    text: 'He types. The model answers in a story it does not quite understand. On the whiteboard, in block letters: NARRANEURONS.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'Narrativity-sensitive neurons in open-weight LLMs, found through ablation studies.' },
  {
    kind: 'action',
    text: 'He kills a cluster of weights mid-generation. The story on screen collapses into flat, plotless prose.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: "Ablate them and the narrative falls apart. They're not incidental — they're load-bearing." },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. LECTURE THEATRE — DAY' },
  {
    kind: 'action',
    text: 'VR headsets sit in a row across the desks. A student adjusts a strap; a simulated film set flickers to life inside the lens.',
  },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'Filmmaking Education Using Virtual Reality and Generative AI for Real-Time Feedback in Simulated Environments. With Ali Darejeh and Sara Mashayekh, ISMAR-Adjunct 2025.',
  },
  {
    kind: 'action',
    text: 'Underneath, a second citation waits: Metaverse and Virtual Reality Integration in Filmmaking Education, a book chapter with Darejeh and Samad Sepasgozar.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'Cinematography feedback, delivered inside the headset, in real time.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. THEATRE — BACKSTAGE — NIGHT' },
  {
    kind: 'action',
    text: 'Performers half in costume, waiting in the wings. A stage manager counts down on her fingers.',
  },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: 'THE MEDIC OF OZ. Directed by David Liu, 2023.' },
  { kind: 'action', text: 'A documentary about the experience of putting on a musical, night after night, until it finally works.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'EXT. CITY STREET — NIGHT' },
  {
    kind: 'action',
    text: 'A boy in a school blazer jogs along an empty platform, backpack gone, train long since left without him.',
  },
  { kind: 'character', text: 'TITLE CARD' },
  { kind: 'dialogue', text: 'TADPOLE. Written and directed by David Liu, 2023.' },
  {
    kind: 'action',
    text: 'A coming-of-age story of smoking, brooding, and incessantly slipping over — told across one very long, very bad night.',
  },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. TUTORIAL ROOM — DAY' },
  { kind: 'action', text: 'A whiteboard, half-covered in a binary search tree. Students argue over the worst-case complexity.' },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'Casual Academic, UNSW, 2025 to present. Data Structures and Algorithms. Screen Production II.',
  },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. HOME OFFICE — DAY' },
  { kind: 'action', text: 'A laptop, open to a React component tree. An AWS console tab sits beside it, half-minimised.' },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: 'Full Stack Software Engineer, Arludo, part-time since 2023. A digital education portal, in production.' },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. UNSW NLP LAB — NIGHT' },
  {
    kind: 'action',
    text: 'A corkboard of scholarship letters, pinned in a neat row above the desk.',
  },
  { kind: 'character', text: 'DAVID' },
  {
    kind: 'dialogue',
    text: 'Research Training Program Scholarship, 2025 to 2027. Development and Research Training Grant, 2026. STEMM Champion, 2026. Taste of Research Scholarship, 2024.',
  },
  { kind: 'transition', text: 'CUT TO:' },

  { kind: 'scene', text: 'INT. LECTURE THEATRE — DAY' },
  {
    kind: 'action',
    text: 'He stands at the front, the VR headsets dark now, the room empty except for one student packing up slowly.',
  },
  { kind: 'character', text: 'DAVID' },
  { kind: 'dialogue', text: "I'm a filmmaker. That is not separate from the research — it's the same question, asked twice." },
  { kind: 'transition', text: 'FADE OUT.' },
];
