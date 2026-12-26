export type ResearchTheme =
  | 'Narrative Theory & LLMs'
  | 'Machine Translation & Evaluation'
  | 'AI in Filmmaking Education';

export interface Publication {
  id: string;
  number: string;
  title: string;
  authors: string;
  venue: string;
  type: 'Preprint' | 'Journal' | 'Conference' | 'Book Chapter';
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
    'My work applies narratological frameworks to the design and evaluation of story-generation systems, and explores reinforcement learning methods for producing more coherent, theory-informed narratives. I also collaborate on research applying VR and generative AI to filmmaking education.',
  ],
  interests: ['Narrative Theory', 'Natural Language Processing', 'Large Language Models', 'Reinforcement Learning', 'Generative AI'],
};

export const RESEARCH_TRAJECTORY =
  "I'm obsessed with how language and narrative shape the way we think, perceive, and understand ourselves and others. I am also a filmmaker, which feeds my interest in storytelling and collaborative work. My research studies LLMs as computational models of narrative, drawing on narrative theory, and I am keen to explore connections with cognitive science. My current work is driven by the underlying question of how LLMs model storytelling. I am open to research directions and collaborations in these areas.";

export const RESEARCH_LINKS = {
  googleScholar: 'https://scholar.google.com/citations?user=yoWsB_0AAAAJ&hl=en&oi=sra',
  unswNlpGroup: 'https://unswnlp.github.io/',
  // Website copy of the CV.
  cv: '/researcher/David-Yiyang-Liu-CV.pdf',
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

// Nothing listed right now. The landing page shows the first entry when there is one.
export const ONGOING_WORK: OngoingWork[] = [];

export interface RecognitionItem {
  id: string;
  title: string;
  org: string;
  year: string;
}

export const RECOGNITION: RecognitionItem[] = [
  { id: 'rtp', title: 'Research Training Program (RTP) Scholarship', org: 'UNSW', year: '2025–2027' },
  { id: 'drtg', title: 'Development and Research Training Grant (DRTG)', org: 'UNSW', year: '2026' },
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

export interface TaughtCourse {
  id: string;
  title: string;
  code: string;
  term: string;
  description: string;
  quote: string;
}

// Ratings: weighted mean of the overall-satisfaction question in the UNSW surveys for
// both courses. Quotes are anonymous student comments, kept word for word.
export const TEACHING = {
  ratings:
    'Rated 5.6 out of 6 for teaching overall, and all 43 students who responded were satisfied (UNSW surveys, 2025 and 2026).',
  courses: [
    {
      id: 'arts2065',
      title: 'Screen Production II',
      code: 'ARTS2065',
      term: 'Term 3 2026',
      description: 'I guided student teams through their film projects and gave feedback in class.',
      quote:
        'I liked my tutor David and his style of teaching – he was pretty relaxed and chill, and encouraged the class to voice their opinions and thoughts related to the content we were learning. He always answered my questions and gave very helpful feedback.',
    },
    {
      id: 'comp9024',
      title: 'Data Structures & Algorithms',
      code: 'COMP9024',
      term: 'Term 3 2025',
      description: 'I ran tutorials and encouraged students to take part.',
      quote:
        'It’s truly a lighthearted, enjoyable, and engaging experience to attend your classes.',
    },
  ] satisfies TaughtCourse[],
  relatedWork: [
    {
      id: 'vr-filmmaking-education',
      title: 'VR filmmaking education research',
      year: '2024–2026',
      description:
        'I designed and developed a VR game that teaches cinematography skills, and co-authored a paper and a book chapter on VR and generative AI in filmmaking education.',
    },
    {
      id: 'stemm-champion',
      title: 'UNSW STEMM Champion',
      year: '2026',
      description:
        'I was selected as a 2026 UNSW STEMM Champion, representing and promoting STEMM to prospective students and the wider community.',
    },
  ],
};

export const PUBLICATIONS: Publication[] = [
  {
    id: 'narrative-theory-survey-2026',
    number: '01',
    title: 'Narrative Theory-Driven LLM Methods for Automatic Story Generation and Understanding: A Survey',
    authors: 'D.Y. Liu, A. Joshi, P. Dawson',
    venue: 'Artificial Intelligence Review (Springer), published online 30 October 2026',
    type: 'Journal',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://doi.org/10.1007/s10462-026-11717-0',
    abstract:
      'A survey investigating how narrative theories are applied through large language models in story generation and comprehension tasks. Categorizes NLP research using narratological distinctions and finds that narrative sources extend beyond traditional literature, theoretical synthesis and validation are achievable outcomes, and generation work lags in theoretical application and exploration of non-fiction narratives.',
  },
  {
    id: 'retell-reward-repeat-2026',
    number: '02',
    title: 'Retell, Reward, Repeat: Reinforcement Learning for Narrative Theory-Informed Counterfactual Storytelling',
    authors: 'D.Y. Liu, X. Muston, D. Srirag, A. Joshi, P. Dawson, S. Sequoiah-Grayson',
    venue: 'Proceedings of INLG 2026',
    type: 'Conference',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://aclanthology.org/2026.inlg-long.2/',
    abstract:
      'Introduces RRR, a reinforcement learning approach combining narratology with scalar narrativity to teach story structure to LLMs. Using the TimeTravel dataset extended with human-annotated narrative stages, the method employs d-RLAIF to create training signals without reference outputs, outperforming few-shot and SFT baselines in logic, rationality, and completeness.',
  },
  {
    id: 'satire-explanation-2026',
    number: '03',
    title: 'Unreliable Narrator Framing as a Cost-effective Mechanism for Satire Explanation of Australian and American Satirical News',
    authors: 'K. Gupta, D.Y. Liu, A. Joshi',
    venue: 'ALTA 2026 (24th Annual Workshop of the Australasian Language Technology Association)',
    type: 'Conference',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://arxiv.org/abs/2610.12863',
    abstract:
      'Satirical news is a unique form of misinformation: it is intended to be humorous by the original publication source but can be misinterpreted. Explanation of satirical news articles is challenging because recent and local context needs to be incorporated. This pilot study explores explanation generation for satirical news articles from Australia and compares them alongside those from the USA. The paper demonstrates that framing explanations on unreliable narrator theory in open-weight models can be a feasible, cost-effective alternative to frontier models. Models identify satirical tropes more accurately on the American source than the Australian one. The work results in a novel dataset and an evaluation benchmark for satirical explanation.',
  },
  {
    id: 'narrative-mechanisms-2026',
    number: '04',
    title: 'Interpreting Narrative Mechanisms in Language Models',
    authors: 'D.Y. Liu, A. Joshi, P. Dawson, A. Piper',
    venue: 'arXiv preprint arXiv:2610.12989',
    type: 'Preprint',
    theme: 'Narrative Theory & LLMs',
    year: '2026',
    link: 'https://arxiv.org/abs/2610.12989',
    abstract:
      'Narratology is the field of study concerned with theorising properties of narrative communication. We propose extending its objects of study to include language models (LMs) and present a mechanistic study of how LMs represent narrativity, the degree to which a text exhibits narrative properties. Across GPT-2-Small, Gemma-2-2B, and Llama-3.1-8B, we identify attention heads, MLP neurons, and SAE features whose activations correlate with narrativity. Ablating these components disproportionately increases loss on high-narrativity texts and reduces the narrativity of generations, but benchmark results are mixed. Neuronpedia explanations of identified SAE features carry signals that correspond with theoretical cognitive narrative dimensions. We propose new research directions in which language models can be studied as narrative models, with their computational mechanisms interpretable as theoretical components, and investigate how they contribute to downstream behaviours.',
  },
  {
    id: 'emergency-warning-translation-2026',
    number: '05',
    title: 'How Well Can LLMs Translate Emergency Warnings? An Evaluation of Translation Quality Using Human Error Annotations',
    authors:
      'K. Kurniawan, H. Ali, A. Almutairi, G. Alselwi, U. Farooq, Y. Guo, D.Y. Liu, D. Nguyen, Q.M. Phan, D. Rastogi, M.R. Raza, A. Singh, D. Srirag, B. Suleiman, D.-K. Tran, H. Zhao, A. Joshi, R. Masood, G. Batista, S. Kanhere',
    venue: 'arXiv preprint arXiv:2612.30044',
    type: 'Preprint',
    theme: 'Machine Translation & Evaluation',
    year: '2026',
    link: 'https://arxiv.org/abs/2612.30044',
    abstract:
      "LLMs' capabilities for emergency warning translation and their evaluation remain understudied. We annotate translations of CrisiText dataset samples using MQM, identify common error categories, and meta-evaluate LLM-based metrics. We show that despite their high-quality translations, LLMs still struggle with emergency-critical information. We also show that while LLM-as-a-judge correlates best with humans, the correlation remains moderate for judging individual translations. Our work highlights opportunities to improve LLM-based machine translation of emergency warnings.",
  },
  {
    id: 'vr-filmmaking-education-2025',
    number: '06',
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
    number: '07',
    title: 'Metaverse and Virtual Reality Integration in Filmmaking Education: Applications in Cinematography and Artificial Intelligence Feedback',
    authors: 'David Yiyang Liu, A. Darejeh, S.M.E. Sepasgozar',
    venue: 'Metaverse, Generative AI, and Brain–Computer Interfaces (book chapter)',
    type: 'Book Chapter',
    theme: 'AI in Filmmaking Education',
    year: '2026',
    link: 'https://doi.org/10.1201/9781003557555-6',
    abstract:
      'A book chapter examining how metaverse and VR technologies integrate with AI-driven feedback systems in cinematography education.',
  },
];
