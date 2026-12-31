export interface SkillGroup {
  number: string;
  title: string;
  subtitle: string;
  disciplineNote: string;
  items: string[];
}

export interface SkillDetail {
  name: string;
  group: string;
  description: string;
  project?: string;
}

export interface PipelineStage {
  step: string;
  label: string;
  status: 'Input' | 'Exploring' | 'Planned' | 'Goal';
  note: string;
}

export interface ExplorationEntry {
  number: string;
  title: string;
  focus: string;
  note: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', number: '01' },
  { id: 'about', label: 'About', number: '02' },
  { id: 'skills', label: 'Skills', number: '03' },
  { id: 'projects', label: 'Projects', number: '04' },
  { id: 'exploration', label: 'Exploring', number: '05' },
  { id: 'contact', label: 'Contact', number: '06' },
] as const;

export const HERO_CONTENT = {
  kicker: 'The Ancient Knowledge Archive · Personal Portfolio',
  name: 'Tanushree Shirke',
  roleLine: 'Computer Engineering Student | Developer | Technology Explorer',
  description:
    'I enjoy exploring how technology works, solving problems and building practical digital experiences. From interactive web applications to computer vision experiments, I am constantly learning and turning ideas into working projects.',
  institution: 'Universal College of Engineering · 2024–2028',
  primaryCta: 'Explore My Work',
  secondaryCta: 'Contact Me',
};

export const ABOUT_CONTENT = {
  sectionNumber: '01',
  eyebrow: 'About',
  title: 'Curiosity is where every discovery begins.',
  paragraphs: [
    'I am a Computer Engineering student at Universal College of Engineering, studying from 2024 to 2028.',
    'I am interested in software development, problem-solving, computer vision and understanding how different technologies work together.',
    'I enjoy building practical projects because they allow me to turn concepts into something tangible.',
    'I am continuously learning and experimenting with new technologies.',
  ],
  folio: {
    heading: 'Scholar Record',
    institution: 'Universal College of Engineering',
    programme: 'Computer Engineering',
    period: '2024–2028',
    focus: 'Software Development · Computer Vision · Web Interfaces',
    approach: 'Learning by building working projects and testing ideas in code.',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    title: 'Programming Languages',
    subtitle: 'Foundational languages and querying',
    disciplineNote: 'Structured logic, problem-solving, scripting and database queries.',
    items: ['Python', 'C++', 'SQL', 'JavaScript'],
  },
  {
    number: '02',
    title: 'Web Development',
    subtitle: 'Interactive browser interfaces',
    disciplineNote: 'Semantic layout, responsive design and component-driven interfaces.',
    items: ['HTML', 'CSS', 'React.js'],
  },
  {
    number: '03',
    title: 'AI and Computer Vision',
    subtitle: 'Ongoing study and experimentation',
    disciplineNote: 'Image preprocessing, visual representation and learning fundamentals.',
    items: ['Machine Learning fundamentals', 'Computer Vision', 'OpenCV'],
  },
  {
    number: '04',
    title: 'Hardware and Tools',
    subtitle: 'Prototyping, workflow and version control',
    disciplineNote: 'Everyday tools for writing code, tracking revisions and exploring hardware.',
    items: ['Arduino', 'VS Code', 'Git', 'GitHub'],
  },
];

export const SKILL_DETAILS: SkillDetail[] = [
  {
    name: 'Python',
    group: 'Programming Languages',
    description:
      'Used to explore image preprocessing and computer vision concepts with OpenCV in the Visual Similar Product Finder.',
    project: 'Visual Similar Product Finder',
  },
  {
    name: 'C++',
    group: 'Programming Languages',
    description: 'Studying structured programming logic and problem-solving fundamentals.',
  },
  {
    name: 'SQL',
    group: 'Programming Languages',
    description: 'Learning relational querying and how structured data is organised and retrieved.',
  },
  {
    name: 'JavaScript',
    group: 'Programming Languages',
    description:
      'Used to build interactive browser experiences, including dynamic cake customisation and pricing in Whisk & Frost.',
    project: 'Whisk & Frost',
  },
  {
    name: 'HTML',
    group: 'Web Development',
    description: 'Used to structure accessible, responsive web projects.',
    project: 'Whisk & Frost',
  },
  {
    name: 'CSS',
    group: 'Web Development',
    description: 'Used to shape typography, visual hierarchy, layouts and responsive presentation.',
    project: 'Whisk & Frost',
  },
  {
    name: 'React.js',
    group: 'Web Development',
    description: 'Used to build modular interface components and manage state in OdinEye and this portfolio.',
    project: 'OdinEye',
  },
  {
    name: 'Machine Learning fundamentals',
    group: 'AI and Computer Vision',
    description: 'Studying foundational concepts and how models fit alongside practical software engineering.',
  },
  {
    name: 'Computer Vision',
    group: 'AI and Computer Vision',
    description: 'Exploring how images can be preprocessed and represented to compare visual similarity.',
    project: 'Visual Similar Product Finder',
  },
  {
    name: 'OpenCV',
    group: 'AI and Computer Vision',
    description: 'Working with OpenCV to experiment with image preprocessing for product similarity exploration.',
    project: 'Visual Similar Product Finder',
  },
  {
    name: 'Arduino',
    group: 'Hardware and Tools',
    description: 'Exploring hardware prototyping and simple embedded interactions.',
  },
  {
    name: 'VS Code',
    group: 'Hardware and Tools',
    description: 'Primary code editor used for writing, debugging and organising projects.',
  },
  {
    name: 'Git',
    group: 'Hardware and Tools',
    description: 'Used for version control, tracking changes and managing project history.',
    project: 'Whisk & Frost',
  },
  {
    name: 'GitHub',
    group: 'Hardware and Tools',
    description: 'Used to host repositories, document code and collaborate on web deployments.',
    project: 'OdinEye & Whisk & Frost',
  },
];

export const ODINEYE_PROJECT = {
  number: '01',
  category: 'Gamified Productivity Web Application',
  title: 'OdinEye',
  headline: 'Turn productivity into a quest.',
  description:
    "OdinEye is a gamified productivity web application inspired by Odin's sacrifice for wisdom and the symbolism of runes. It combines everyday productivity tools with a quest-like experience to make focused work more engaging.",
  features: [
    {
      title: 'To-do list',
      description: 'Organise daily tasks and track progress inside the workspace.',
    },
    {
      title: 'Focus timer',
      description: 'Dedicate uninterrupted time blocks to active tasks.',
    },
    {
      title: 'Task-gated word puzzles',
      description: 'Unlock word puzzle challenges as tasks are completed.',
    },
    {
      title: 'Animated Norse-inspired quest guide',
      description: 'An atmospheric guide framing focus sessions as a mythological quest.',
    },
    {
      title: "Today's Visions",
      description: 'A dedicated view highlighting priorities and focus for the day.',
    },
    {
      title: 'Interactive puzzle experience',
      description: 'Engaging word challenges woven directly into the productivity flow.',
    },
  ],
  technologies: ['React', 'TypeScript', 'Vite'],
  liveUrl: 'https://odin-eye-brown.vercel.app/',
  githubUrl: 'https://github.com/Tanushirke-oss/OdinEye',
};

export const WHISK_FROST_PROJECT = {
  number: '02',
  category: 'Interactive Custom Cake Designing and Ordering Website',
  title: 'Whisk & Frost',
  headline: 'Your imagination. Your cake. Your creation.',
  description:
    'Whisk & Frost is an interactive cake-designing and ordering website that lets users create personalised cakes instead of simply selecting from a catalogue. Users can customise flavours, sizes, tiers, frosting and toppings, watch their cake design update through a live preview, and see the price respond to their selections.',
  distinction:
    'Unlike an ordinary bakery catalogue where visitors only choose pre-made items, Whisk & Frost centres on building a personalised cake with a live preview and responsive pricing.',
  features: [
    {
      title: 'Custom Cake Builder',
      description: 'Users create their own cake by choosing from the available customisation options.',
    },
    {
      title: 'Live Cake Preview',
      description: 'The cake preview changes as users customise their design.',
    },
    {
      title: 'Dynamic Pricing',
      description: 'The displayed price responds to the selected cake options.',
    },
    {
      title: 'Cake Customisation',
      description: 'Users choose flavour, size, number of tiers, frosting and toppings.',
    },
    {
      title: 'Signature Cakes',
      description: 'Users can also browse ready-made signature cake options.',
    },
    {
      title: 'Cart and Ordering',
      description: 'Users can add cakes to the cart and continue through the ordering flow.',
    },
  ],
  technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Vercel'],
  liveUrl: 'https://tanu-vs-cake-site.vercel.app/',
  githubUrl: 'https://github.com/Tanushirke-oss/Tanu-VS-cake-site',
};

export const VISUAL_FINDER_PROJECT = {
  number: '03',
  category: 'Computer Vision',
  title: 'Visual Similar Product Finder',
  status: 'In Progress',
  headline: 'Finding visual similarities through computer vision.',
  description:
    'A computer vision project exploring how visually similar products can be identified from uploaded images.',
  currentExploration: [
    {
      number: '01',
      label: 'Exploring',
      detail: 'Image preprocessing using Python and OpenCV.',
    },
    {
      number: '02',
      label: 'Exploring',
      detail: 'Exploring image feature extraction.',
    },
    {
      number: '03',
      label: 'Planned',
      detail: 'Nearest-neighbour similarity search planned.',
    },
  ],
  technologies: ['Python', 'OpenCV'],
  pipeline: [
    {
      step: '01',
      label: 'Image Input',
      status: 'Input',
      note: 'An uploaded product image serves as the starting query for comparison.',
    },
    {
      step: '02',
      label: 'Preprocessing',
      status: 'Exploring',
      note: 'Exploring image preparation steps using Python and OpenCV.',
    },
    {
      step: '03',
      label: 'Feature Extraction',
      status: 'Exploring',
      note: 'Investigating visual representations that describe an image’s characteristics.',
    },
    {
      step: '04',
      label: 'Similarity Search',
      status: 'Planned',
      note: 'Nearest-neighbour similarity search is planned to compare feature representations.',
    },
    {
      step: '05',
      label: 'Matched Products',
      status: 'Goal',
      note: 'Intended direction: surfacing visually similar items related to the uploaded image.',
    },
  ] as PipelineStage[],
};

export const EXPLORATION_CONTENT = {
  sectionNumber: '04',
  eyebrow: 'Exploring',
  title: 'Knowledge is always in progress.',
  subtitle: 'Ongoing areas of study, curiosity and hands-on practice.',
  entries: [
    {
      number: 'I',
      title: 'Computer Vision',
      focus: 'OpenCV · Image Preprocessing',
      note: 'Learning how raw pixels can be prepared, interpreted and compared for visual similarity tasks.',
    },
    {
      number: 'II',
      title: 'Machine Learning',
      focus: 'Foundational Concepts',
      note: 'Studying core ideas behind data representations, pattern recognition and practical problem framing.',
    },
    {
      number: 'III',
      title: 'Software Development',
      focus: 'Web Interfaces · Problem Solving',
      note: 'Strengthening structured thinking, clean component architecture and version-controlled workflows.',
    },
    {
      number: 'IV',
      title: 'Building Practical Projects',
      focus: 'Concept to Working Build',
      note: 'Turning classroom theory and personal curiosity into interactive, deployable web and vision experiments.',
    },
  ] as ExplorationEntry[],
};

export const CONTACT_CONTENT = {
  sectionNumber: '05',
  eyebrow: 'Contact',
  title: 'Every new connection begins with a conversation.',
  subtitle: 'For project discussions, collaborations or a simple hello, reach out directly through any channel below.',
  name: 'Tanushree Shirke',
  role: 'Computer Engineering Student · Universal College of Engineering',
  email: 'tanu.shirke06@gmail.com',
  phoneDisplay: '+91-7350673572',
  phoneHref: 'tel:+917350673572',
  githubUrl: 'https://github.com/Tanushirke-oss',
  githubHandle: 'github.com/Tanushirke-oss',
};
