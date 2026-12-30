/**
 * Central editable content store for Prathamjot Singh Bharaj's portfolio.
 * Update URLs, copy, dates, or asset paths here without touching layout components.
 */

export const PROFILE = {
  firstName: 'PRATHAMJOT',
  lastName: 'SINGH BHARAJ',
  shortMark: 'PSB',
  descriptor: [
    'Computer Science Undergraduate',
    'AI & ML Enthusiast',
    'Developer',
    'Creative Thinker',
  ],
  intro:
    "I enjoy building things at the intersection of technology, artificial intelligence and design. From experimenting with machine learning models to developing products and leading creative initiatives, I'm constantly exploring ideas and turning them into something tangible.",
  location: 'New Delhi, India',
  availability: 'Currently exploring AI/ML internships & product collaborations',
  statusLabel: 'Open to Opportunities',
  email: 'prathamjotbharaj@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prathamjot-singh-bharaj/',
  github: 'https://github.com/PrathamjotSingh',
  resumeUrl: '/assets/Prathamjot_Singh_Bharaj_Resume.pdf',
  resumeFileName: 'Prathamjot_Singh_Bharaj_Resume.pdf',
  portraitUrl: '/assets/pratham-portrait.jpg',
  portraitAlt: 'Portrait of Prathamjot Singh Bharaj wearing a charcoal suit, plaid tie, and white turban',
  cgpa: '9.265',
  college: 'Guru Tegh Bahadur Institute of Technology (GTBIT)',
  degree: 'B.Tech — Computer Science & Engineering',
  graduation: 'Expected 2028',
  yearsSpan: '2024 — 2028',
};

export const NAV_ITEMS = [
  { id: 'introduction', num: '01', label: 'Introduction' },
  { id: 'journey', num: '02', label: 'My Journey' },
  { id: 'work', num: '03', label: 'Selected Work' },
  { id: 'expertise', num: '04', label: 'Expertise' },
  { id: 'leadership', num: '05', label: 'Leadership & Recognition' },
  { id: 'beyond', num: '06', label: 'Beyond the Screen' },
  { id: 'contact', num: '07', label: 'Contact' },
];

export const IDENTITY_PILLARS = [
  {
    num: '01',
    title: 'The Builder',
    accent: 'cobalt',
    description:
      'Developing real products, experimenting with AI and machine learning pipelines, and turning curious hypotheses into working software.',
  },
  {
    num: '02',
    title: 'The Creative',
    accent: 'orange',
    description:
      'Caring deeply about visual hierarchy, typography, interface clarity, and storytelling that makes complex ideas feel effortless.',
  },
  {
    num: '03',
    title: 'The Leader',
    accent: 'lime',
    description:
      'Stepping up for student communities, guiding creative teams, and coordinating large technical initiatives beyond the classroom.',
  },
];

export const JOURNEY_MILESTONES = [
  {
    id: 'education',
    period: 'Aug 2024 — 2028',
    phase: 'Foundation',
    tag: 'Education',
    accent: 'cobalt',
    title: 'Guru Tegh Bahadur Institute of Technology (GTBIT)',
    subtitle: 'Bachelor of Technology — Computer Science & Engineering',
    highlight: 'CGPA 9.265 · Expected Graduation 2028',
    description:
      'Started undergraduate studies in New Delhi, building strong foundations across Data Structures & Algorithms, Object-Oriented Programming, Linear Algebra, Probability & Statistics, DBMS, Software Engineering, and Computer Networks.',
    points: [
      'Began exploring programming and full-stack software development',
      'Built strong mathematical grounding for machine learning',
      'Balanced academic rigour with community leadership from year one',
    ],
  },
  {
    id: 'technical-growth',
    period: '2025',
    phase: 'Exploration',
    tag: 'AI & ML Training',
    accent: 'orange',
    title: 'Diving into Artificial Intelligence & Machine Learning',
    subtitle: 'Introduction to Machine Learning with AI — Internshala',
    highlight: 'Recognised as a Top Performer',
    description:
      'Moved beyond syntax into applied problem solving — completing structured hands-on training covering Python, data preprocessing, exploratory data analysis, supervised and unsupervised learning, model development, and evaluation.',
    points: [
      'Worked on classification, NLP vectorisation, and predictive modelling',
      'Developed an instinct for turning raw datasets into usable web products',
      'Combined statistical rigour with clean frontend interfaces',
    ],
  },
  {
    id: 'hind-di-chadar',
    period: 'Jul 2025 — Oct 2025',
    phase: 'Creative Web',
    tag: 'Digital Heritage',
    accent: 'lime',
    title: '350th Shaheedi Diwas WebApp — Hind Di Chadar',
    subtitle: 'Developed for Delhi Sikh Gurdwara Management Committee (DSGMC)',
    highlight: 'Live at hind-di-chadar.gtbit.ac.in',
    description:
      'Designed user flows, visual storytelling, and an accessible digital tribute website dedicated to Sri Guru Tegh Bahadur Ji — combining cultural authenticity with modern web architecture.',
    points: [
      'Reduced average task completion time by 20%',
      'Improved usability scores by 30% through culturally aligned UI patterns',
    ],
  },
  {
    id: 'ieee-design',
    period: 'Jul 2025 — Aug 2026',
    phase: 'Community',
    tag: 'Design Leadership',
    accent: 'orange',
    title: 'Graphic Design Coordinator & IEEE Delhi SSN',
    subtitle: 'IEEE GTBIT SB · IEEE Delhi Section Student Network',
    highlight: 'DSSYWLC 2025 Student Network Award',
    description:
      'Took ownership of creative execution, visual identity, and digital branding across campus and Delhi Section initiatives — designing 50+ IEEE-branded assets that contributed to a 30% rise in outreach and visibility.',
    points: [
      'Served as Creative Head for IEEE Day 2025 (GTBIT & DTU, 1000+ participants)',
      'Recognised as Exemplary Performer at DSSYWLC 2024',
      'Awarded the IEEE Delhi Section Student Network Award',
    ],
  },
  {
    id: 'projects-hackathons',
    period: 'Jan 2026 — Apr 2026',
    phase: 'Building',
    tag: 'Shipped & Hackathons',
    accent: 'cobalt',
    title: 'Applied ML Products & National Hackathons',
    subtitle: 'Loan Approval ML · PitchPool · FinQuest.ai · VIHAAN 9.0',
    highlight: 'Hardware Track Finalist — VIHAAN 9.0, IEEE DTU',
    description:
      'Built and shipped across software, ML, and hardware — from predicting loan approvals and evaluating startup pitches at VIHAAN 8.0 (DTU), to crafting FinQuest.ai and reaching the hardware track finals at VIHAAN 9.0 with WheelMate.',
    points: [
      'Developed PitchPool for VIHAAN 8.0 at DTU',
      'Explored agri-tech innovation with AgriGuard at VEGATHON 2.0',
      'Reached VIHAAN 9.0 hardware track finals integrating ML & hardware',
    ],
  },
  {
    id: 'leadership-now',
    period: 'Mar 2026 — Present',
    phase: 'Leadership',
    tag: 'Current Chapter',
    accent: 'lime',
    title: 'Vice Chairperson — IEEE GTBIT Student Branch',
    subtitle: 'Also serving as Placement Coordinator, T&P Cell GTBIT (Apr 2026 — Present)',
    highlight: 'Leading a 570+ member student community',
    description:
      'Guiding one of the largest technical student communities on campus — planning 15+ technical events and workshops annually while simultaneously coordinating 10+ campus recruitment drives alongside 20+ recruiters and 300+ students.',
    points: [
      'Serving as Ambassador for IEEE Day 2026 & IEEEXtreme 20.0',
      'Developing SMS Guard (Oct — Nov 2026): 98.35% accuracy LinearSVC spam detector',
      'Continuing to ship products that blend AI depth with thoughtful design',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'finquest',
    number: '01',
    tier: 'flagship',
    title: 'FinQuest.ai',
    category: 'AI / FinTech / Product Development',
    year: '2026',
    tagline: 'An India-first gamified financial literacy platform inspired by Duolingo.',
    description:
      'FinQuest.ai makes financial literacy engaging, accessible, and interactive through a game-like learning life simulator. It blends structured progression, XP, streaks, interactive financial calculators, a zero-risk paper trading simulator, and an AI-powered financial literacy mentor.',
    contribution:
      'Designed the product experience, interactive financial tools suite, learning flow, and AI mentor integration with an emphasis on real Indian financial contexts (NIFTY 50, SIPs, CIBIL, 42% APR credit traps).',
    highlights: [
      { label: 'Core Concept', value: '₹1 Cr Risk-Free Sim' },
      { label: 'AI Mentor', value: 'Aurelius Intelligence' },
      { label: 'Interactive Suite', value: '4 Live Calculators' },
    ],
    tech: ['Python', 'FastAPI', 'React', 'Vite', 'Tailwind CSS', 'AI Integration'],
    accent: 'orange',
    githubUrl: null, // Editable: add FinQuest repository URL
    liveUrl: 'https://finquestai.vercel.app/',
    images: [
      {
        src: '/assets/finquest/hero.png',
        caption: 'Landing experience — gamified curriculum, progress tracker & paper trading portal',
        label: 'Main Interface',
      },
      {
        src: '/assets/finquest/ai-coach.png',
        caption: 'Aurelius Intelligence — Gemini-powered financial literacy mentor with quick prompts',
        label: 'AI Coach',
      },
      {
        src: '/assets/finquest/tools.png',
        caption: 'Financial Tools Suite — live SIP Wealth Compounder projecting ₹25,22,880 corpus',
        label: 'Tools Suite',
      },
    ],
  },
  {
    id: 'pitchpool',
    number: '03',
    tier: 'flagship',
    title: 'PitchPool',
    category: 'AI / Machine Learning / Startup Technology',
    year: 'VIHAAN 8.0 · DTU',
    tagline: 'AI-powered startup pitch evaluation and community-backed funding platform.',
    description:
      'Developed as part of VIHAAN 8.0 at Delhi Technological University (DTU), PitchPool explores how NLP and machine learning can evaluate early-stage startup pitches objectively — generating structured evaluation scores while opening up community-backed funding starting from ₹500.',
    contribution:
      'Architected the NLP preprocessing and TF-IDF feature pipeline paired with a Random Forest evaluation model, framing how quantitative pitch signals complement accessible micro-investing.',
    highlights: [
      { label: 'Model Pipeline', value: 'TF-IDF + Random Forest' },
      { label: 'Entry Contribution', value: 'From ₹500' },
      { label: 'Competition', value: 'VIHAAN 8.0, DTU' },
    ],
    tech: ['Python', 'Scikit-learn', 'Random Forest', 'TF-IDF', 'NLP', 'Machine Learning'],
    accent: 'cobalt',
    githubUrl: null, // Editable: add PitchPool repository URL
    liveUrl: null, // Editable: add PitchPool live demo URL
    images: [],
    visualPlaceholder: {
      badge: 'Concept Architecture · No Fabricated UI',
      title: 'Structured Pitch Intelligence Pipeline',
      stages: [
        { step: '01', label: 'Pitch Intake', desc: 'Problem, market size, traction & business model text' },
        { step: '02', label: 'NLP Vectorisation', desc: 'Text cleaning & TF-IDF weighted feature extraction' },
        { step: '03', label: 'ML Scoring', desc: 'Random Forest ensemble outputs structured viability scores' },
        { step: '04', label: 'Community Pool', desc: 'Transparent micro-backing starting at ₹500' },
      ],
    },
  },
  {
    id: 'sms-guard',
    number: '02',
    tier: 'flagship',
    title: 'SMS Guard',
    category: 'Artificial Intelligence / NLP / Machine Learning',
    year: 'Oct — Nov 2026',
    tagline: 'Real-time SMS spam detection powered by TF-IDF vectorisation and LinearSVC.',
    description:
      'An end-to-end machine learning web application that classifies SMS messages as spam or legitimate (ham) in real time. Built on a cleaned SMS Spam Collection dataset and deployed as a responsive Flask application on Render.',
    contribution:
      'Handled dataset deduplication, text preprocessing, 5-fold cross-validation, LinearSVC model training, evaluation diagnostics, Flask inference integration, and frontend interface design.',
    metrics: [
      { value: '98.35%', label: 'Test Accuracy' },
      { value: '97.77%', label: '5-Fold CV Accuracy' },
      { value: '94.49%', label: 'Spam Precision' },
      { value: '92.31%', label: 'Spam Recall' },
      { value: '5,572', label: 'Original Messages' },
      { value: '5,169', label: 'Unique After Cleanup' },
    ],
    tech: ['Python', 'Flask', 'Scikit-learn', 'LinearSVC', 'TF-IDF', 'NLP'],
    accent: 'lime',
    githubUrl: 'https://github.com/PrathamjotSingh/SMS_classifier',
    liveUrl: 'https://sms-classifier-fnv3.onrender.com/',
    images: [
      {
        src: '/assets/smsguard/analyzer.png',
        caption: 'Message Analyzer interface — 5,000 TF-IDF features powering live LinearSVC inference',
        label: 'Analyzer UI',
      },
      {
        src: '/assets/smsguard/result.png',
        caption: 'Live prediction output classifying an everyday message accurately as Ham (legitimate)',
        label: 'Prediction Output',
      },
      {
        src: '/assets/smsguard/github.png',
        caption: 'Public GitHub repository structure: data, models, notebooks, static, templates & app.py',
        label: 'Repository',
      },
    ],
  },
  {
    id: 'hind-di-chadar',
    number: '06',
    tier: 'showcase',
    title: 'Hind Di Chadar',
    category: 'Web Development / UI/UX / Digital Storytelling',
    year: 'Jul — Oct 2025',
    tagline: 'A digital tribute website dedicated to Sri Guru Tegh Bahadur Ji, built for DSGMC.',
    description:
      'Commemorating 350 years of the martyrdom legacy, life, teachings, and sacrifices of Sri Guru Tegh Bahadur Ji. Combining thoughtful information architecture, multilingual access, audio recitation, and an illustrated historical journey map into one dignified digital experience.',
    contribution:
      'Designed user flows, visual storytelling, multilingual layout structure, and culturally aligned UI patterns — reducing average task time by 20% and improving usability scores by 30%.',
    highlights: [
      { label: 'Client / Org', value: 'DSGMC' },
      { label: 'Usability Lift', value: '+30% Score' },
      { label: 'Task Efficiency', value: '−20% Avg Time' },
    ],
    tech: ['Web Development', 'UI/UX Design', 'Information Architecture', 'Visual Storytelling'],
    accent: 'orange',
    githubUrl: null, // Editable: add repository URL if public
    liveUrl: 'https://hind-di-chadar.gtbit.ac.in/',
    images: [
      {
        src: '/assets/hind-di-chadar/home.png',
        caption: 'Original homepage featuring structured navigation into history, Bani, events & gallery',
        label: 'Homepage',
      },
      {
        src: '/assets/hind-di-chadar/salok.png',
        caption: 'Salok Mahalla 9 reading experience with integrated 24-minute audio player',
        label: 'Salok Mahalla 9',
      },
      {
        src: '/assets/hind-di-chadar/timeline.png',
        caption: 'Illustrated historical journey timeline connecting key Gurdwara milestones',
        label: 'Historical Map',
      },
    ],
  },
  {
    id: 'loan-approval',
    number: '04',
    tier: 'compact',
    title: 'Loan Approval Prediction',
    category: 'Machine Learning / Predictive Analytics',
    year: 'Jan 2026',
    tagline: 'Supervised classification benchmarking applicant creditworthiness on historical data.',
    description:
      'A supervised machine learning study exploring missing-value handling, categorical encoding, exploratory heatmaps, and multi-algorithm comparison to predict loan approval outcomes.',
    contribution:
      'Built the preprocessing pipeline, compared multiple classification models, visualised performance diagnostics and correlation heatmaps, and achieved ~79% accuracy on the held-out test split.',
    stat: { value: '~79%', label: 'Test Set Accuracy' },
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
    accent: 'cobalt',
    githubUrl: 'https://github.com/PrathamjotSingh/loan-approval-prediction-ml',
    liveUrl: null,
    images: [],
  },
  {
    id: 'agriguard',
    number: '05',
    tier: 'compact',
    title: 'AgriGuard',
    category: 'AI / Agriculture / Innovation',
    year: 'VEGATHON 2.0',
    tagline: 'Technology-driven exploration addressing practical agricultural challenges.',
    description:
      'Developed for VEGATHON 2.0, AgriGuard investigates how emerging AI and software tools can assist with real-world agricultural decision-making and resilience.',
    contribution:
      'Collaborated on problem framing, technical approach, and rapid hackathon prototyping under time constraints.',
    stat: { value: 'VEGATHON 2.0', label: 'Competition Entry' },
    tech: ['AI Concepts', 'Problem Framing', 'Rapid Prototyping', 'Hackathon Build'],
    accent: 'lime',
    githubUrl: null, // Editable: add AgriGuard repository URL
    liveUrl: null,
    images: [],
  },
];

export const EXPERTISE_GROUPS = [
  {
    num: '01',
    title: 'Programming',
    accent: 'cobalt',
    note: 'Languages I reach for when solving algorithmic problems, scripting pipelines, and working with structured data.',
    skills: ['Python', 'Java', 'C++', 'SQL', 'MySQL'],
  },
  {
    num: '02',
    title: 'AI & Machine Learning',
    accent: 'orange',
    note: 'Hands-on foundations across the end-to-end ML workflow — from raw data cleaning to evaluated classification models.',
    skills: [
      'Machine Learning',
      'Natural Language Processing',
      'Data Preprocessing',
      'Exploratory Data Analysis',
      'Supervised Learning',
      'Unsupervised Learning',
      'Model Development',
      'Model Evaluation',
      'Scikit-learn',
    ],
  },
  {
    num: '03',
    title: 'Development',
    accent: 'lime',
    note: 'Web frameworks and modern frontend tooling for shipping interactive products and serving ML models.',
    skills: ['FastAPI', 'Flask', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    num: '04',
    title: 'Design & Creative',
    accent: 'orange',
    note: 'Visual craft applied to student communities, digital storytelling, event identities, and product interfaces.',
    skills: [
      'Figma',
      'Adobe Photoshop',
      'Canva',
      'Framer',
      'AI-Assisted Design Tools',
      'UI/UX Design',
      'Graphic Design',
    ],
  },
];

export const FEATURED_LEADERSHIP = {
  role: 'Vice Chairperson',
  org: 'IEEE GTBIT Student Branch',
  period: 'March 2026 — Present',
  communityMetric: '570+',
  communityLabel: 'Member Student Community',
  summary:
    'Stepping into the leadership of one of GTBIT’s most active technical communities — directing annual strategy, coordinating cross-functional student teams, cultivating industry and academic collaborations, and driving execution across 15+ technical events and workshops engaging 300+ active students.',
  highlights: [
    '570+ Student Members',
    '15+ Events & Workshops Annually',
    'Cross-Team Leadership & Collaboration',
  ],
};

export const LEADERSHIP_ROLES = [
  {
    role: 'Placement Coordinator',
    org: 'Training & Placement Cell, GTBIT',
    period: 'Apr 2026 — Present',
    detail:
      'Coordinated 10+ campus recruitment drives, liaising with 20+ recruiters and 300+ students to streamline communication and hiring execution.',
  },
  {
    role: 'Creative Head',
    org: 'IEEE Day 2025 — GTBIT & DTU Student Branches',
    period: '2025',
    detail:
      'Led creative execution and visual branding for a flagship inter-college celebration engaging 1,000+ participants.',
  },
  {
    role: 'Graphic Design Coordinator',
    org: 'IEEE GTBIT & IEEE Delhi SSN Team (2025–26)',
    period: 'Jul 2025 — Aug 2026',
    detail:
      'Directed visual identity and designed 50+ IEEE-branded digital assets, contributing to a 30% increase in outreach and event visibility.',
  },
  {
    role: 'Ambassador',
    org: 'IEEE Day 2026',
    period: '2026',
    detail: 'Representing the global IEEE Day celebration and fostering participation across the student community.',
  },
  {
    role: 'Ambassador',
    org: 'IEEEXtreme 20.0',
    period: '2026',
    detail: 'Promoting IEEE’s flagship 24-hour competitive programming challenge and mobilizing student teams.',
  },
];

export const RECOGNITIONS = [
  {
    title: 'IEEE Delhi Section Student Network Award',
    context: 'DSSYWLC 2025',
    detail: 'Recognised for outstanding contributions to the Graphic Design Committee and IEEE Delhi Section initiatives.',
    accent: 'cobalt',
  },
  {
    title: 'Hardware Track Finalist — VIHAAN 9.0',
    context: 'IEEE DTU · Apr 2026',
    detail:
      'Reached the hardware track finals with WheelMate — a plug-and-play wheelchair motor kit under ₹5,000 combining practical engineering, joystick control, and tool-free attachment.',
    link: 'https://github.com/PrathamjotSingh/wheelmate',
    linkLabel: 'WheelMate Repo',
    accent: 'orange',
  },
  {
    title: 'Exemplary Performer — DSSYWLC 2024',
    context: 'IEEE Delhi Section',
    detail: 'Honoured for active contribution and performance during the Delhi Section Student & Young Professional Women in Engineering Leadership Congress.',
    accent: 'lime',
  },
  {
    title: 'Top Performer — Machine Learning with AI Training',
    context: 'Internshala Trainings',
    detail: 'Recognised as a top performer completing practical assignments across EDA, preprocessing, supervised & unsupervised learning, and evaluation.',
    accent: 'cobalt',
  },
];

export const BEYOND_NOTES = [
  {
    num: '01',
    title: 'Products Over Scripts',
    text: 'A model in a notebook is a starting point. I love figuring out how to wrap it in an interface people genuinely want to click through and understand.',
  },
  {
    num: '02',
    title: 'Real-World AI',
    text: 'Whether it is spotting spam messages, teaching personal finance, or scoring startup pitches, I am drawn to AI problems grounded in everyday utility.',
  },
  {
    num: '03',
    title: 'Visual Curiosity',
    text: 'Good typography, intentional spacing, and thoughtful colour systems energise me almost as much as a clean confusion matrix.',
  },
  {
    num: '04',
    title: 'Learning by Doing',
    text: 'Every project, hackathon deadline, and community role has taught me faster than passive reading ever could.',
  },
  {
    num: '05',
    title: 'People & Initiative',
    text: 'Building alongside motivated teammates — whether leading creative direction or coordinating campus drives — keeps the work meaningful.',
  },
];
