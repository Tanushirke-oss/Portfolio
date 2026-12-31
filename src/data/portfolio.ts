export interface SkillGroup {
  code: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface SkillDetail {
  name: string;
  description: string;
  project?: string;
}

export interface PipelineStage {
  step: string;
  label: string;
  status: 'Exploring' | 'Planned' | 'Goal' | 'Input';
  note: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'exploration', label: 'Exploring' },
  { id: 'contact', label: 'Contact' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'COMPUTER ENGINEERING STUDENT · DEVELOPER · TECHNOLOGY EXPLORER',
  subheading: 'Computer Engineering Student | Developer | Technology Explorer',
  intro: 'I build interactive web experiences and explore computer vision, machine learning and software development by making practical projects.',
  supporting: 'Currently studying Computer Engineering at Universal College of Engineering.',
};

export const ABOUT_CONTENT = {
  eyebrow: 'About',
  title: 'A Little About Me',
  paragraphs: [
    "I'm a Computer Engineering student at Universal College of Engineering (2024–2028). I like understanding how things work, solving problems and building projects that let me learn by doing.",
    'My current interests are software development, computer vision and machine learning fundamentals. I enjoy moving between an idea, an interface and the code that makes it work.',
  ],
  education: {
    institution: 'Universal College of Engineering',
    degree: 'Computer Engineering',
    period: '2024–2028',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    code: '01',
    title: 'Programming Languages',
    subtitle: 'Languages and database querying',
    items: ['Python', 'C++', 'JavaScript', 'SQL'],
  },
  {
    code: '02',
    title: 'Web Development',
    subtitle: 'Markup, styling & component interfaces',
    items: ['HTML', 'CSS', 'React.js'],
  },
  {
    code: '03',
    title: 'AI & Computer Vision',
    subtitle: 'Areas of study and exploration',
    items: ['Machine Learning Fundamentals', 'Computer Vision', 'OpenCV'],
  },
  {
    code: '04',
    title: 'Tools & Hardware',
    subtitle: 'Version control and hardware exploration',
    items: ['Arduino'],
  },
];

export const SKILL_DETAILS: SkillDetail[] = [
  { name: 'Python', description: 'Used to explore computer vision with OpenCV and to develop the Visual Similar Product Finder concept.', project: 'Visual Similar Product Finder' },
  { name: 'C++', description: 'Studying structured programming and problem-solving fundamentals.' },
  { name: 'JavaScript', description: 'Used in web development projects to build interactive browser experiences.', project: 'OdinEye' },
  { name: 'SQL', description: 'Learning structured data querying and database fundamentals.' },
  { name: 'HTML', description: 'Used to build the structure of responsive web projects.' },
  { name: 'CSS', description: 'Used to shape layouts, visual identity and responsive presentation across web projects.' },
  { name: 'React.js', description: 'Used to organise interface components and application state in this portfolio.', project: 'Portfolio' },
  { name: 'Machine Learning Fundamentals', description: 'Currently learning foundational ideas and how they connect to practical software systems.' },
  { name: 'Computer Vision', description: 'Exploring image preprocessing and feature extraction for visual similarity concepts.', project: 'Visual Similar Product Finder' },
  { name: 'OpenCV', description: 'Using OpenCV while exploring image-based analysis for a product similarity application.', project: 'Visual Similar Product Finder' },
  { name: 'Arduino', description: 'Exploring hardware prototyping and embedded control concepts.' },
];

export const ODINEYE_PROJECT = {
  number: '02',
  category: 'Gamified Productivity Web Application',
  headline: 'Complete a task. Focus your mind. Unlock the next challenge.',
  description:
    "OdinEye is a gamified productivity web application inspired by Odin's sacrifice for wisdom and the symbolism of runes. It connects task completion and focused work with task-gated word puzzles, making progress part of an interactive challenge.",
  features: [
    'To-do list',
    'Focus timer',
    'Task-gated word puzzles',
    'Animated Norse quest guide',
    "Today's Visions section",
    'Interactive word puzzle experience',
  ],
  technologies: ['React', 'TypeScript', 'Vite'],
  liveUrl: 'https://odin-eye-brown.vercel.app/',
  githubUrl: 'https://github.com/Tanushirke-oss/OdinEye',
};

export const WHISK_FROST_PROJECT = {
  number: '01',
  title: 'Whisk & Frost',
  category: 'Interactive Custom Cake Design & Ordering',
  headline: 'Your imagination. Your cake. Your creation.',
  description:
    'An interactive cake-designing experience where users build personalised cakes from scratch. Choose flavours, sizes, tiers, frosting and toppings, watch the design take shape through a live preview, and see the price respond to every choice.',
  difference:
    'Users create a cake around their own choices instead of selecting only from a catalogue of pre-designed cakes.',
  features: [
    { title: 'Custom Cake Builder', description: 'Build a personalised cake from available options instead of selecting only a pre-designed cake.' },
    { title: 'Live Cake Preview', description: 'See the cake preview change as the design is customised.' },
    { title: 'Dynamic Pricing', description: 'The displayed price responds to the selected cake options.' },
    { title: 'Cake Customisation', description: 'Choose flavour, size, number of tiers, frosting and toppings.' },
    { title: 'Signature Cakes', description: 'Browse ready-made signature cake options as well.' },
    { title: 'Cart & Ordering', description: 'Add cakes to a cart and continue through the ordering experience.' },
  ],
  technologies: ['HTML', 'CSS', 'JavaScript', 'Git', 'GitHub', 'Vercel'],
  liveUrl: 'https://tanu-vs-cake-site.vercel.app/',
  githubUrl: 'https://github.com/Tanushirke-oss/Tanu-VS-cake-site',
};

export const EXPLORATION_CONTENT = {
  eyebrow: 'Currently Exploring',
  title: 'What I’m Exploring',
  interests: [
    'Computer Vision',
    'Machine Learning',
    'Software Development',
    'Building practical projects',
  ],
  project: {
    title: 'Visual Similar Product Finder',
    status: 'IN PROGRESS',
    description:
      'Developing a computer vision application that aims to identify visually similar products from uploaded images. The work involves exploring image preprocessing and feature extraction using Python and OpenCV, with nearest-neighbour search planned for retrieving similar products.',
    confirmedTools: ['Python', 'OpenCV'],
    plannedConcept: 'Nearest-neighbour search (planned)',
  },
  pipeline: [
    {
      step: '01',
      label: 'IMAGE INPUT',
      status: 'Input',
      note: 'A product image is the intended input for visual comparison.',
    },
    {
      step: '02',
      label: 'PREPROCESSING',
      status: 'Exploring',
      note: 'Preparing images using Python and OpenCV for consistent downstream analysis.',
    },
    {
      step: '03',
      label: 'FEATURE EXTRACTION',
      status: 'Exploring',
      note: 'Exploring representations that capture key visual characteristics of each image.',
    },
    {
      step: '04',
      label: 'SIMILARITY SEARCH',
      status: 'Planned',
      note: 'Nearest-neighbour search is planned to compare extracted features against indexed items.',
    },
    {
      step: '05',
      label: 'MATCHED PRODUCTS',
      status: 'Goal',
      note: 'Intended output: returning visually similar products related to the uploaded image.',
    },
  ] as PipelineStage[],
};

export const CONTACT_CONTENT = {
  eyebrow: 'Contact',
  title: 'Get In Touch',
  name: 'Tanushree Shirke',
  role: 'Computer Engineering Student · Universal College of Engineering',
  email: 'tanu.shirke06@gmail.com',
  phoneDisplay: '+91-7350673572',
  phoneHref: 'tel:+917350673572',
  githubUrl: 'https://github.com/Tanushirke-oss',
  githubHandle: 'github.com/Tanushirke-oss',
};
