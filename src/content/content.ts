/**
 * HACKIT 5.0 — Verified Content & Kollywood Creative Script
 *
 * Sourced exclusively from:
 * 1. HACKIT 5.0 – Official Teaser.html
 * 2. hackit venue sponsor proposal.pdf
 * 3. SVCE_Club_Logos_Reference.pdf
 */

export interface DialogueCard {
  id: string;
  roleTag: string;
  sceneCue: string;
  line: string;
  subtext: string;
  accent: 'fire' | 'gold' | 'white';
}

export interface KeyObjective {
  number: string;
  reelCode: string;
  title: string;
  description: string;
}

export interface StandoutPillar {
  code: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface StoryboardAct {
  actNumber: string;
  actTitle: string;
  stageSubtitle: string;
  reelLabel: string;
  scriptNotes: string;
  cinematicCue: string;
  deliverableFocus: string;
}

export const teaserTaglines = {
  tamilOpening: 'இது ஒரு சாதாரண நாள் இல்லை.',
  tamilOpeningTranslation: 'This is not an ordinary day.',
  tamilHero: 'கோட் பண்ற நேரம்… சினிமா ஆகும்.',
  tamilHeroTranslation: 'When it is time to code… it becomes cinema.',
  productionBanner: 'DEPARTMENT OF INFORMATION TECHNOLOGY, SVCE PRESENTS',
  clubsLine: 'AIT  ·  CSI SVCE  ·  CYBER NOVA',
};

export const kollywoodDialogues: DialogueCard[] = [
  {
    id: 'dlg-1',
    roleTag: 'PROLOGUE · VOICEOVER',
    sceneCue: 'EXT. SVCE CAMPUS — NIGHT',
    line: '“Oru kaalathula… cinema-vae namma ooru-oda moochu. Ippo… adhu namma campus-kku vandhuruchu.”',
    subtext: 'Once upon a time, cinema was the very breath of our land. Now… it has arrived on our campus.',
    accent: 'gold',
  },
  {
    id: 'dlg-2',
    roleTag: 'THE ANTAGONIST · THE CLOCK',
    sceneCue: 'INT. WAR ROOM — HOUR 00:01',
    line: '“Deadline-oda velaiyaattu… unga laptop-la mudiyum.”',
    subtext: 'The game with the deadline… ends right on your laptop screen.',
    accent: 'fire',
  },
  {
    id: 'dlg-3',
    roleTag: 'THE PROTAGONIST · LEAD DEVELOPER',
    sceneCue: 'CLOSE UP — TERMINAL GLOW',
    line: '“Deadline-a paathu bayappadura aalu naan illa.”',
    subtext: 'I am not the kind of coder who flinches in front of a deadline.',
    accent: 'white',
  },
  {
    id: 'dlg-4',
    roleTag: 'THE CHALLENGE · FACE-OFF',
    sceneCue: 'SPLIT SCREEN — 24 HOURS ON THE REEL',
    line: '“Appo… 24 mani neram-la yaar jeikkaraanga-nu paakalaam.” — “Paakalaam… jeikkarathu en team thaan.”',
    subtext: 'Then let us see who conquers in 24 hours. — Let us see… victory belongs to my team.',
    accent: 'gold',
  },
  {
    id: 'dlg-5',
    roleTag: 'INTERVAL BLOCK · MASS ENTRY',
    sceneCue: 'MAIN STAGE — SPOTLIGHT & SMOKE',
    line: '“BUG-A PAATHU NAAN BAYAPPADA MAATEN… BUG THAAN ENNAI PAATHU ODANUM!”',
    subtext: 'I do not fear the bug… the bug must run when it sees my code!',
    accent: 'fire',
  },
  {
    id: 'dlg-6',
    roleTag: 'CLIMAX · PUNCH DIALOGUE',
    sceneCue: 'FINAL COMMIT — PRODUCTION DEPLOY',
    line: '“NAAN LATE-A VANDHAALUM… LATEST-A THAAN VARUVEN! IDHU HACKATHON ILLA… POAR!”',
    subtext: 'Even if I arrive late, I arrive with the latest build! This is not just a hackathon… this is war!',
    accent: 'gold',
  },
  {
    id: 'dlg-7',
    roleTag: 'THE CALL TO TEAMS · THEATRE ROAR',
    sceneCue: 'CURTAIN RISES — SVCE SOUNDSTAGE',
    line: '“Idea irukka? Team irukka? Appo kalambu… stage ready!”',
    subtext: 'Got an idea? Got a team? Then gear up… the stage is ready!',
    accent: 'fire',
  },
];

export const cbccCertificateData = {
  formNumber: 'FORM HACK-A',
  ruleNumber: 'Rule 24 (hrs)',
  emblemSymbol: '⚡',
  emblemLabel: 'CODE · FIRE',
  govtTamil: 'மத்திய கோட் சான்றிதழ் வாரியம்',
  boardName: 'CENTRAL BOARD OF CODE CERTIFICATION',
  ratingCode: 'C/A',
  ratingLabel: 'CODERS\nAPPROVED',
  filmTitle: '“HACKIT 5.0” (TAMIL / TECH)',
  lengthMeters: '86,400 SECS',
  reelsCount: '24 HRS',
  certNumber: 'No. SVCE / IT / 5.0',
  certDate: '24-HOUR MARATHON',
  applicantText: 'DEPARTMENT OF INFORMATION TECHNOLOGY, SVCE — AIT · CSI · CYBER NOVA',
  committeeHeader: 'EXAMINING COMMITTEE',
  committeeMembers: [
    '1. SMT. DEBUG DEVI',
    '2. SHRI. SYNTAX ERROR',
    '3. SMT. PULL REQUEST',
    '4. SHRI. DEADLINE KUMAR',
    '5. SHRI. COMMIT MANI, EXAMINING OFFICER',
  ],
  stampText: 'PASSED',
};

export const clapboardData = {
  production: 'HACKIT 5.0',
  roll: '05',
  scene: '01',
  take: '01',
  director: 'SVCE · DEPT. OF IT',
  camera: '24 HRS · NON-STOP',
  clubs: 'AIT · CSI · CYBER NOVA',
  dates: '24-HOUR MARATHON',
};

export const storyOverview = {
  headline: 'WHEN 24 HOURS OF ENGINEERING TURNS INTO BLOCKBUSTER CINEMA.',
  leadParagraph:
    'HACKIT 5.0 is a 24-hour National-Level Hackathon organised by the Department of Information Technology at Sri Venkateswara College of Engineering (SVCE), brought to life by the Association of Information Technologists (AIT), Computer Society of India – SVCE Branch (CSI) and Cyber Nova.',
  secondParagraph:
    'Designed as a high-energy 24-hour innovation marathon, HACKIT 5.0 brings together student developers, designers and problem-solvers from across the country to transform raw ideas into working technological prototypes under real-world constraints.',
  aitContext:
    'Through technical symposiums, workshops, coding competitions, seminars and flagship hackathons, the organising student bodies at SVCE bridge the gap between academic learning and real-world industry practices—nurturing problem-solving abilities, teamwork and hands-on engineering.',
};

export const standoutPillars: StandoutPillar[] = [
  {
    code: 'REEL 01',
    title: '24-Hour Innovation Sprint',
    subtitle: 'NON-STOP PROTOTYPE MARATHON',
    description:
      'An uninterrupted 24-hour development cycle where teams move from blank repositories to functional, demonstrable systems.',
  },
  {
    code: 'REEL 02',
    title: 'National-Level Participation',
    subtitle: 'CONVERGENCE OF STUDENT TALENT',
    description:
      'A competitive national stage uniting ambitious student builders across institutions to collaborate, compete and benchmark their skills.',
  },
  {
    code: 'REEL 03',
    title: 'Prototype-Oriented Approach',
    subtitle: 'WORKING CODE OVER SLIDE DECKS',
    description:
      'Focuses on building tangible, working prototypes that validate technical feasibility and address practical challenges.',
  },
  {
    code: 'REEL 04',
    title: 'Industry-Led Evaluation',
    subtitle: 'REAL-WORLD TECHNICAL SCRUTINY',
    description:
      'Experienced industry professionals evaluate developed prototypes on innovation, technical implementation, feasibility and real-world impact.',
  },
  {
    code: 'REEL 05',
    title: 'Collaborative Innovation',
    subtitle: 'INTERDISCIPLINARY TEAMWORK',
    description:
      'Brings together students with diverse technical strengths to combine domain knowledge, architecture, design and presentation under pressure.',
  },
];

export const keyObjectives: KeyObjective[] = [
  {
    number: '01',
    reelCode: 'SCENE 01 · PROBLEM-SOLVING',
    title: 'Promote Real-World Problem-Solving',
    description:
      'Encourage participants to identify and address practical challenges through innovative, feasible and technology-driven solutions.',
  },
  {
    number: '02',
    reelCode: 'SCENE 02 · EMERGING TECH',
    title: 'Foster Innovation and Creativity',
    description:
      'Provide a dynamic environment where students can experiment with emerging technologies, think beyond conventional approaches and turn ideas into working prototypes.',
  },
  {
    number: '03',
    reelCode: 'SCENE 03 · SYNERGY',
    title: 'Encourage Interdisciplinary Collaboration',
    description:
      'Bring together students from diverse academic backgrounds to collaborate, combining their knowledge, perspectives and technical skills.',
  },
  {
    number: '04',
    reelCode: 'SCENE 04 · INDUSTRY BRIDGE',
    title: 'Bridge Academia and Industry',
    description:
      'Introduce industry perspectives into the problem-solving process by engaging experienced industry professionals who evaluate solutions, assess their practical relevance and offer valuable feedback.',
  },
  {
    number: '05',
    reelCode: 'SCENE 05 · EXECUTION',
    title: 'Strengthen Technical and Professional Skills',
    description:
      'Enhance participants’ coding, critical thinking, teamwork, communication, time management and presentation skills through an intensive 24-hour development experience.',
  },
  {
    number: '06',
    reelCode: 'SCENE 06 · RECOGNITION',
    title: 'Recognise Emerging Talent',
    description:
      'Identify and recognise innovative ideas, technical excellence and promising solutions through a structured evaluation process involving industry professionals.',
  },
];

export const storyboardActs: StoryboardAct[] = [
  {
    actNumber: 'ACT 01',
    actTitle: 'THE CALL',
    stageSubtitle: 'Problem Statement Release',
    reelLabel: 'OPENING REEL · CHALLENGE BRIEFING',
    scriptNotes:
      'Introduction to challenges and problem domains from industries. Teams analyze real-world constraints and select their battleground.',
    cinematicCue: 'The theatre lights dim. The problem domains hit the big screen.',
    deliverableFocus: 'Problem domain understanding & challenge selection',
  },
  {
    actNumber: 'ACT 02',
    actTitle: 'THE SETUP',
    stageSubtitle: 'Ideation & Team Strategy',
    reelLabel: 'STORYBOARDING · ARCHITECTURE',
    scriptNotes:
      'Identifying approaches and planning solutions. Teams lock in their system architecture, tech stack and execution roadmap for the 24-hour marathon.',
    cinematicCue: 'Chalkboards, wireframes and architecture diagrams take shape.',
    deliverableFocus: 'Solution blueprint & technical architecture',
  },
  {
    actNumber: 'ACT 03',
    actTitle: 'THE SPRINT',
    stageSubtitle: '24-Hour Development Sprint',
    reelLabel: 'MAIN PRODUCTION · NON-STOP CODING',
    scriptNotes:
      '24-hour designing, coding and building prototypes. Core modules, APIs, interfaces and hardware/software integrations are engineered live.',
    cinematicCue: '“Idhu hackathon illa… poar!” Keyboards fire through the night.',
    deliverableFocus: 'Core prototype engineering & feature build',
  },
  {
    actNumber: 'ACT 04',
    actTitle: 'THE CUT',
    stageSubtitle: 'Testing & Refinement',
    reelLabel: 'THE EDITING ROOM · DEBUGGING',
    scriptNotes:
      'Improving functionality and validating solutions. Edge cases are squashed, workflows are polished and end-to-end prototype stability is verified.',
    cinematicCue: 'In the editing room, every frame and function is tightened.',
    deliverableFocus: 'Debugging, validation & release candidate build',
  },
  {
    actNumber: 'ACT 05',
    actTitle: 'THE SCREENING',
    stageSubtitle: 'Final Demonstration',
    reelLabel: 'PREMIERE SHOW · LIVE DEMO',
    scriptNotes:
      'Presenting developed prototypes before the evaluation panel. Teams demonstrate live working software and defend their architectural choices.',
    cinematicCue: 'First Day First Show — the prototype runs live before the panel.',
    deliverableFocus: 'Live product demonstration & technical pitch',
  },
  {
    actNumber: 'ACT 06',
    actTitle: 'THE VERDICT',
    stageSubtitle: 'Industry Evaluation & Recognition',
    reelLabel: 'BOX OFFICE VERDICT · RECOGNITION',
    scriptNotes:
      'Assessment by industry professionals based on innovation, technical implementation, feasibility and impact, followed by recognition of emerging talent.',
    cinematicCue: 'The jury delivers the verdict. The finest builds take the spotlight.',
    deliverableFocus: 'Evaluation on innovation, implementation, feasibility & impact',
  },
];
