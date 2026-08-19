export type ResearchTheme = 'Narrative Theory & LLMs' | 'AI in Filmmaking Education';

export interface Publication {
  id: string;
  number: string;
  title: string;
  authors: string;
  venue: string;
  type: 'Preprint' | 'Conference' | 'Book Chapter';
  theme: ResearchTheme;
  year: string;
  link?: string;
  abstract?: string;
}

export const RESEARCHER_INFO = {
  name: 'David Yiyang Liu',
  title: 'MPhil Student',
  affiliation: 'University of New South Wales (UNSW)',
  group: 'UNSW NLP',
  bio: [
    "I'm an MPhil student at the University of New South Wales (UNSW), researching the intersection of narrative theory, natural language processing, and large language models. I'm part of the UNSW NLP research group.",
    'My work applies narratological frameworks to the design and evaluation of story-generation systems, and explores reinforcement learning methods for producing more coherent, theory-informed narratives. I also collaborate on research applying VR and generative AI to filmmaking education — a natural extension of my background as a filmmaker.',
  ],
  interests: ['Narrative Theory', 'Natural Language Processing', 'Large Language Models', 'Reinforcement Learning', 'Generative AI'],
};

export const RESEARCH_TRAJECTORY =
  "I'm obsessed with how language and narrative shape the way we think, perceive, and understand ourselves and others. I am also a filmmaker, which feeds my interest in storytelling and collaborative work. My research studies LLMs as computational models of narrative, drawing on narrative theory, and I am keen to explore connections with cognitive science. My current work is driven by the underlying question of how LLMs model storytelling. I am open to research directions and collaborations in these areas.";

export const RESEARCH_LINKS = {
  googleScholar: 'https://scholar.google.com/citations?user=yoWsB_0AAAAJ&hl=en&oi=sra',
  unswNlpGroup: 'https://unswnlp.github.io/',
  email: 'daavidliu@gmail.com',
};

export const THESIS = {
  title: 'The Storytelling Machine: LLMs as Computational Models of Narrative',
  supervisors: ['Dr Aditya Joshi (primary)', 'Prof Paul Dawson', 'Dr Sebastian Sequoiah-Grayson'],
  description:
    'I study LLMs as computational models of narrative, drawing on narrative theory to develop methods for story generation, understanding, and interpretability.',
};

export interface OngoingWork {
  id: string;
  title: string;
  description: string;
}

export const ONGOING_WORK: OngoingWork[] = [
  {
    id: 'narraneurons',
    title: 'NarraNeurons: Narrativity-Sensitive Neurons in Open-Weight LLMs',
    description:
      'Identifying narrativity-sensitive neurons in open-weight LLMs via ablation studies, showing they play a distinct, measurable role in narrative representation and generation.',
  },
];

export interface RecognitionItem {
  id: string;
  title: string;
  org: string;
  year: string;
}

export const RECOGNITION: RecognitionItem[] = [
  { id: 'rtp', title: 'Research Training Program (RTP) Scholarship', org: 'UNSW', year: '2025–2027' },
  { id: 'drtg', title: 'Domestic Research Training Grant (DRTG)', org: 'UNSW', year: '2026' },
  { id: 'stemm-champion', title: 'STEMM Champion', org: 'UNSW STEMM Champions Program', year: '2026' },
  { id: 'tor-scholarship', title: 'Taste of Research Scholarship', org: 'UNSW', year: '2024' },
];

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  bullets?: string[];
  link?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'casual-academic',
    role: 'Casual Academic',
    org: 'UNSW',
    period: '2025–Present',
    description: 'I tutor across Computer Science and Engineering, and Arts and Media.',
    bullets: ['Data Structures and Algorithms', 'Screen Production II'],
  },
  {
    id: 'arludo',
    role: 'Full Stack Software Engineer',
    org: 'Arludo',
    period: '2023–Present',
    description:
      'I develop and maintain features for a digital education portal using React and AWS, part-time.',
    link: 'https://arludo.com',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'narrative-theory-survey-2026',
    number: '01',
    title: 'Narrative Theory-Driven LLM Methods for Automatic Story Generation and Understanding: A Survey',
    authors: 'D.Y. Liu, A. Joshi, P. Dawson',
    venue: 'arXiv preprint arXiv:2602.15851 — under review, Artificial Intelligence Review (Springer)',
    type: 'Preprint',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://arxiv.org/abs/2602.15851',
    abstract:
      'A survey investigating how narrative theories are applied through large language models in story generation and comprehension tasks. Categorizes NLP research using narratological distinctions and finds that narrative sources extend beyond traditional literature, theoretical synthesis and validation are achievable outcomes, and generation work lags in theoretical application and exploration of non-fiction narratives.',
  },
  {
    id: 'retell-reward-repeat-2026',
    number: '02',
    title: 'Retell, Reward, Repeat: Reinforcement Learning for Narrative Theory-Informed Story Retelling',
    authors: 'D.Y. Liu, X. Muston, D. Srirag, A. Joshi, S. Sequoiah-Grayson',
    venue: 'Proceedings of INLG 2026',
    type: 'Conference',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://arxiv.org/abs/2601.17226',
    abstract:
      'Introduces RRR, a reinforcement learning approach combining narratology with scalar narrativity to teach story structure to LLMs. Using the TimeTravel dataset extended with human-annotated narrative stages, the method employs d-RLAIF to create training signals without reference outputs, outperforming few-shot and SFT baselines in logic, rationality, and completeness.',
  },
  {
    id: 'vr-filmmaking-education-2025',
    number: '03',
    title: 'Filmmaking Education Using Virtual Reality and Generative AI for Real-Time Feedback in Simulated Environments',
    authors: 'A. Darejeh, D. Liu, S. Mashayekh',
    venue: '2025 IEEE International Symposium on Mixed and Augmented Reality Adjunct (ISMAR-Adjunct)',
    type: 'Conference',
    theme: 'AI in Filmmaking Education',
    year: '2025',
    abstract:
      'Explores the use of virtual reality and generative AI to deliver real-time feedback to filmmaking students within simulated production environments.',
  },
  {
    id: 'metaverse-filmmaking-education',
    number: '04',
    title: 'Metaverse and Virtual Reality Integration in Filmmaking Education: Applications in Cinematography and Artificial Intelligence Feedback',
    authors: 'D. Liu, A. Darejeh, S.M.E. Sepasgozar',
    venue: 'Metaverse, Generative AI, and Brain–Computer Interfaces (book chapter)',
    type: 'Book Chapter',
    theme: 'AI in Filmmaking Education',
    year: '2025',
    abstract:
      'A book chapter examining how metaverse and VR technologies integrate with AI-driven feedback systems in cinematography education.',
  },
];
