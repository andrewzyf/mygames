export type ProjectCategory =
  | 'Games & 3D'
  | 'Web Apps'
  | 'AI & Tools'
  | 'Experiments';

export type FilterCategory = 'All' | ProjectCategory;

export interface Project {
  id: string;
  name: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  url: string;
  githubUrl?: string;
  mobileUrl?: string;
  preview: string;
  featured?: boolean;
  hostLabel: string;
}

export interface ArchiveProject {
  id: string;
  name: string;
  summary: string;
  status: 'Local / Source Only' | 'Offline Deployment';
  githubUrl: string;
  stack: string[];
}

export const CATEGORIES: FilterCategory[] = [
  'All',
  'Web Apps',
  'AI & Tools',
  'Games & 3D',
  'Experiments',
];

export const GITHUB_PROFILE = {
  handle: '@andrewzyf',
  url: 'https://github.com/andrewzyf',
};

export const PROJECTS: Project[] = [
  {
    id: 'endrue',
    name: 'Endrue',
    description:
      'A calm, minimalist student workspace that brings daily planning, long-term goals, and study notes together in one distraction-free app.',
    category: 'Web Apps',
    stack: ['Next.js', 'React', 'TypeScript'],
    url: 'https://www.endrue.com',
    preview: '/previews/endrue.jpg',
    featured: true,
    hostLabel: 'endrue.com',
  },
  {
    id: 'atelier',
    name: 'Atelier 3D',
    description:
      'Interactive 3D room and desk setup studio with Gemini AI layout generation, furniture catalog placement, day/night lighting, and PNG export.',
    category: 'AI & Tools',
    stack: ['Three.js', 'React', 'Gemini AI'],
    url: 'https://3datelier.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/atelier',
    preview: '/previews/atelier.jpg',
    hostLabel: '3datelier.vercel.app',
  },
  {
    id: 'alychess',
    name: 'AlyChess',
    description:
      'Free browser chess review and training suite powered by Stockfish 19 NNUE, offering depth analysis, tactical puzzles, and AI coaching.',
    category: 'AI & Tools',
    stack: ['React', 'Stockfish', 'Vite'],
    url: 'https://alychess.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/alychess',
    preview: '/previews/alychess.jpg',
    hostLabel: 'alychess.vercel.app',
  },
  {
    id: 'lozzify',
    name: 'Lozzify',
    description:
      'Classroom countdown timer and curated soundtrack player featuring custom playlists, MP3 uploads, and quick session presets.',
    category: 'Web Apps',
    stack: ['React', 'Supabase', 'Motion'],
    url: 'https://lozzify.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/lozzify',
    preview: '/previews/lozzify.jpg',
    hostLabel: 'lozzify.vercel.app',
  },
  {
    id: 'nyc',
    name: 'New York Minute',
    description:
      'Open-world 3D New York City life simulation sandbox in the browser—find an apartment, ride the subway, and build your own story.',
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://nyc-mu-flame.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Nyc',
    preview: '/previews/nyc.jpg',
    hostLabel: 'nyc-mu-flame.vercel.app',
  },
  {
    id: 'inktrack',
    name: 'InkTrack',
    description:
      'Hand-inked, comic-book arcade racer across land, sea, and sky tracks with daily challenges, ghost replays, and a built-in track editor.',
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://inktracks.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Inktrack',
    preview: '/previews/inktrack.jpg',
    hostLabel: 'inktracks.vercel.app',
  },
  {
    id: 'ugaopensource',
    name: 'UGA Open Source',
    description:
      'Student-run study library for browsing and sharing class notes, summaries, flashcards, and practice questions by subject.',
    category: 'Web Apps',
    stack: ['React', 'Vite', 'TypeScript'],
    url: 'https://ugaopensource.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Ugaopensourcepage',
    preview: '/previews/ugaopensource.jpg',
    hostLabel: 'ugaopensource.vercel.app',
  },
  {
    id: 'connectuga',
    name: 'ConnectUGA',
    description:
      'Classic collegiate-style campus portal with official notices, course hubs, assignment submissions, and instant student/teacher demo logins.',
    category: 'Web Apps',
    stack: ['React', 'TypeScript', 'Tailwind'],
    url: 'https://connectuga.vercel.app',
    preview: '/previews/connectuga.jpg',
    hostLabel: 'connectuga.vercel.app',
  },
  {
    id: 'mp3wanda',
    name: 'MP3 Wanda',
    description:
      'Cloud music player and listening stats dashboard supporting URL imports, local MP3/MP4 files, equalizer tuning, and custom playlists.',
    category: 'Web Apps',
    stack: ['HTML5', 'JavaScript', 'Web Audio'],
    url: 'https://mp3wanda.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Mp3wanda',
    preview: '/previews/mp3wanda.jpg',
    hostLabel: 'mp3wanda.vercel.app',
  },
  {
    id: 'marineford',
    name: 'Marineford 3D',
    description:
      'Walkable 3D recreation of One Piece’s Marineford headquarters rendered with stylized PBR shading, custom sky, and animated ocean waves.',
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://marineford-five.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/marineford',
    preview: '/previews/marineford.jpg',
    hostLabel: 'marineford-five.vercel.app',
  },
  {
    id: 'water7',
    name: 'Water 7',
    description:
      'Walkable 3D recreation of One Piece’s Water 7 canal city with docks, bridges, street lamps, and Yagara Bulls.',
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'HTML5'],
    url: 'https://andrewzyf.github.io/water7/',
    githubUrl: 'https://github.com/andrewzyf/water7',
    preview: '/previews/water7.jpg',
    hostLabel: 'andrewzyf.github.io/water7',
  },
  {
    id: 'enieslobby',
    name: 'Enies Lobby',
    description:
      'Walkable 3D recreation of One Piece’s judicial island suspended above the swirling ocean waterfall.',
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'HTML5'],
    url: 'https://andrewzyf.github.io/enieslobby/',
    githubUrl: 'https://github.com/andrewzyf/enieslobby',
    preview: '/previews/enieslobby.jpg',
    hostLabel: 'andrewzyf.github.io/enieslobby',
  },
  {
    id: 'namemash',
    name: 'NameMash',
    description:
      'Real-time pairwise Elo ranking platform for names, fictional characters, and brand contenders.',
    category: 'Web Apps',
    stack: ['React', 'Supabase', 'Vite'],
    url: 'https://namemash.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/namemash',
    preview: '/previews/namemash.jpg',
    hostLabel: 'namemash.vercel.app',
  },
  {
    id: 'butterflychaos',
    name: 'Butterfly Chaos',
    description:
      '3D physics chain-reaction roguelike where you customize your character and trigger escalating chaos across multi-floor arenas.',
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'JavaScript'],
    url: 'https://butterflychaos.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/butterflychaos',
    preview: '/previews/butterflychaos.jpg',
    hostLabel: 'butterflychaos.vercel.app',
  },
  {
    id: 'clashroyale',
    name: 'Embergate Arena',
    description:
      'Real-time three-bridge lane strategy game inspired by Clash Royale, driven by a deterministic 30 Hz fixed-timestep simulation.',
    category: 'Games & 3D',
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3'],
    url: 'https://clashroyale-nu.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/clashroyale',
    preview: '/previews/clashroyale.jpg',
    hostLabel: 'clashroyale-nu.vercel.app',
  },
  {
    id: 'minecraft2',
    name: 'Voxelcraft',
    description:
      'Single-file browser voxel sandbox with procedural FBM terrain, chunk-based rendering, and local save, load, and file export support.',
    category: 'Games & 3D',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://minecraft2-alpha.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/minecraft2.0',
    mobileUrl: 'https://minecraft2mobile.vercel.app',
    preview: '/previews/minecraft2.jpg',
    hostLabel: 'minecraft2-alpha.vercel.app',
  },
  {
    id: 'spiderman',
    name: 'Webrunner II',
    description:
      'Physics-driven 3D web-swinging sandbox across a procedural Manhattan night skyline with custom GLSL shaders and live speed telemetry.',
    category: 'Games & 3D',
    stack: ['Three.js', 'GLSL', 'HTML5'],
    url: 'https://spiderman-dusky.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/spiderman',
    mobileUrl: 'https://spidermanmobile.vercel.app',
    preview: '/previews/spiderman.jpg',
    hostLabel: 'spiderman-dusky.vercel.app',
  },
  {
    id: 'minecraft',
    name: 'WebCraft',
    description:
      'Browser Minecraft engine featuring DDA raycasting, Survival and Creative modes, seeded world generation, and a dedicated mobile edition.',
    category: 'Games & 3D',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://minecraft-ashy-rho.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/minecraft',
    mobileUrl: 'https://minecraftmobile.vercel.app',
    preview: '/previews/minecraft.jpg',
    hostLabel: 'minecraft-ashy-rho.vercel.app',
  },
  {
    id: 'moneyapp',
    name: 'Money Tracker',
    description:
      'Lightweight personal finance dashboard for tracking income, expenses, affordability checks, and savings goals in one view.',
    category: 'Web Apps',
    stack: ['HTML5', 'JavaScript', 'CSS3'],
    url: 'https://moneyapp-plum.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/moneyapp',
    preview: '/previews/moneyapp.jpg',
    hostLabel: 'moneyapp-plum.vercel.app',
  },
  {
    id: 'fortify',
    name: 'Fortify',
    description:
      '3D browser tactical action prototype with Rookie, Veteran, and Elite difficulty tiers and keyboard/mouse deployment controls.',
    category: 'Experiments',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://fortify-six-eta.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/fortify',
    preview: '/previews/fortify.jpg',
    hostLabel: 'fortify-six-eta.vercel.app',
  },
  {
    id: 'facemash',
    name: 'Facemash 2003',
    description:
      'Retro 2003-inspired pairwise photo ranking engine where users upload their own images for head-to-head Elo matchups.',
    category: 'Experiments',
    stack: ['HTML5', 'JavaScript', 'CSS3'],
    url: 'https://facemash-pearl.vercel.app',
    preview: '/previews/facemash.jpg',
    hostLabel: 'facemash-pearl.vercel.app',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'ironman',
    name: 'Stark Archives',
    summary: 'Procedural exploded-view Iron Man armor exhibit in Three.js.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/ironman',
    stack: ['Three.js', 'React', 'TypeScript'],
  },
  {
    id: 'spider-sim',
    name: 'Spider-Sim',
    summary: 'Insomniac-style web-swinging and combat sandbox with Rapier WASM.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/spider',
    stack: ['Three.js', 'Rapier3D', 'TypeScript'],
  },
  {
    id: 'macos',
    name: 'macOS Sequoia Web',
    summary: 'Interactive macOS 15 desktop simulator with window manager and Dock.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/macos',
    stack: ['React', 'Vite', 'Tailwind'],
  },
  {
    id: 'phylab',
    name: 'PhysicsLab',
    summary: 'Describe physics experiments in plain language to generate 3D sims.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/Phylab',
    stack: ['TypeScript', 'Three.js'],
  },
  {
    id: 'nitrobowl',
    name: 'Nitrobowl',
    summary: 'Rocket-powered car soccer in the browser with 120 Hz physics.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/rocket',
    stack: ['Three.js', 'TypeScript', 'Vite'],
  },
  {
    id: 'thesis',
    name: 'Thesis',
    summary: 'Narrative Shares market anchored to binary milestone resolutions.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/thesis',
    stack: ['Next.js', 'Recharts', 'TypeScript'],
  },
  {
    id: 'uncstats',
    name: 'UncStats',
    summary: 'Thermal-receipt telemetry audit for Instagram Reels doomscrolling.',
    status: 'Offline Deployment',
    githubUrl: 'https://github.com/andrewzyf/Uncstats',
    stack: ['TypeScript', 'Android'],
  },
  {
    id: 'stochio',
    name: 'Stochio',
    summary: 'Private user-owned MCP context-handoff layer between AI assistants.',
    status: 'Local / Source Only',
    githubUrl: 'https://github.com/andrewzyf/Stochio',
    stack: ['MCP SDK', 'TypeScript', 'Zod'],
  },
];
