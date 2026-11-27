export type ProjectCategory =
  | 'Games & 3D'
  | 'Web Apps'
  | 'AI & Tools'
  | 'Experiments';

export type FilterCategory = 'All' | ProjectCategory;

export interface CategoryRoute {
  category: FilterCategory;
  path: string;
  label: string;
}

export const CATEGORY_ROUTES: CategoryRoute[] = [
  { category: 'All', path: '/', label: 'All' },
  { category: 'Web Apps', path: '/webapps', label: 'Web Apps' },
  { category: 'AI & Tools', path: '/ai', label: 'AI & Tools' },
  { category: 'Games & 3D', path: '/games', label: 'Games & 3D' },
  { category: 'Experiments', path: '/experiments', label: 'Experiments' },
];

export const PATH_TO_CATEGORY: Record<string, FilterCategory> = {
  '/': 'All',
  '/all': 'All',
  '/webapps': 'Web Apps',
  '/web-apps': 'Web Apps',
  '/apps': 'Web Apps',
  '/ai': 'AI & Tools',
  '/aitools': 'AI & Tools',
  '/tools': 'AI & Tools',
  '/games': 'Games & 3D',
  '/3d': 'Games & 3D',
  '/experiments': 'Experiments',
};

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  category: ProjectCategory;
  stack: string[];
  url: string;
  githubUrl?: string;
  mobileUrl?: string;
  preview: string;
  gallery?: string[];
  featured?: boolean;
  hostLabel: string;
}

export interface ArchiveProject {
  id: string;
  name: string;
  summary: string;
  status: 'Local / Source Only' | 'Build Offline';
  githubUrl: string;
  stack: string[];
}

export const GITHUB_PROFILE = {
  handle: '@andrewzyf',
  url: 'https://github.com/andrewzyf',
};

export const PROJECTS: Project[] = [
  {
    id: 'endrue',
    name: 'Endrue',
    tagline: 'Days, goals & notes in one calm place.',
    description:
      'A calm, minimalist student workspace that brings daily planning, long-term goals, and study notes together in one distraction-free app.',
    highlights: [
      'Unified Today view for schedule, goals, and notes',
      'Clean, distraction-free workspace designed for students',
      'Fast cloud sync with instant keyboard-first navigation',
    ],
    category: 'Web Apps',
    stack: ['Next.js', 'React', 'TypeScript'],
    url: 'https://www.endrue.com',
    preview: '/previews/endrue.jpg',
    gallery: ['/previews/endrue.jpg', '/previews/endrue-2.jpg', '/previews/endrue-3.jpg'],
    featured: true,
    hostLabel: 'endrue.com',
  },
  {
    id: 'atelier',
    name: 'Atelier 3D',
    tagline: 'Interactive 3D room & desk setup studio with AI.',
    description:
      'Design and furnish your dream desk setup in an interactive 3D isometric room with Gemini AI layout generation, day/night lighting, and PNG export.',
    highlights: [
      'Real-time 3D isometric room builder powered by Three.js',
      'AI Generate tool using Gemini to arrange setups automatically',
      'Day/Night lighting modes, grid snapping, and PNG/JSON export',
    ],
    category: 'AI & Tools',
    stack: ['Three.js', 'React', 'Gemini AI'],
    url: 'https://3datelier.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/atelier',
    preview: '/previews/atelier.jpg',
    gallery: ['/previews/atelier.jpg', '/previews/atelier-2.jpg'],
    hostLabel: '3datelier.vercel.app',
  },
  {
    id: 'alychess',
    name: 'AlyChess',
    tagline: 'Free Stockfish 19 chess review, puzzles & AI coach.',
    description:
      'Free browser-based chess review and training suite powered by Stockfish 19 Full NNUE, offering depth-16 analysis, tactical puzzles, and Coach Aly.',
    highlights: [
      'Client-side Stockfish 19 Full NNUE evaluation right in the browser',
      'Full game review, brilliancy detection, and tactical trainer',
      'Play against Coach Aly, self-analyze, or challenge a friend',
    ],
    category: 'AI & Tools',
    stack: ['React', 'Stockfish', 'Vite'],
    url: 'https://alychess.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/alychess',
    preview: '/previews/alychess.jpg',
    gallery: ['/previews/alychess.jpg', '/previews/alychess-2.jpg'],
    hostLabel: 'alychess.vercel.app',
  },
  {
    id: 'macos',
    name: 'macOS Sequoia',
    tagline: 'Interactive macOS 15 desktop running in your browser.',
    description:
      'A fully interactive macOS 15 Sequoia web simulator that boots from a power button through a lock screen into a working desktop with window manager, Dock, and apps.',
    highlights: [
      'Authentic power-on boot sequence and Guest lock screen',
      'Working window manager, menu bar, and animated macOS Dock',
      'Built entirely with React 19, Vite, and Tailwind CSS v4',
    ],
    category: 'Web Apps',
    stack: ['React', 'Vite', 'Tailwind'],
    url: 'https://macosopus.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/macos',
    preview: '/previews/macos.jpg',
    gallery: ['/previews/macos.jpg', '/previews/macos-boot.jpg'],
    hostLabel: 'macosopus.vercel.app',
  },
  {
    id: 'ironman',
    name: 'Stark Archives',
    tagline: 'Interactive 3D exploded-view Iron Man armor exhibit.',
    description:
      'A holographic Hall of Armor workshop terminal featuring nine procedurally generated Iron Man suits with deep inspectable component hierarchies and telemetry.',
    highlights: [
      'Nine procedural Iron Man armors (Mark I–LXXXV) with zero asset downloads',
      'Exploded-view schematic controls and 227-node component tree',
      'Real-time WebGL telemetry gauges and render pipeline toggles',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'React', 'TypeScript'],
    url: 'https://ironmanbuild.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/ironman',
    preview: '/previews/ironman.jpg',
    gallery: ['/previews/ironman.jpg', '/previews/ironman-boot.jpg'],
    hostLabel: 'ironmanbuild.vercel.app',
  },
  {
    id: 'spider-sim',
    name: 'Spider-Sim',
    tagline: 'Physics-driven 3D web-swinging & combat sandbox.',
    description:
      'An Insomniac-style Spider-Man traversal and combat sandbox built with Three.js and Rapier WASM physics—with procedural city, suits, and 60 FPS night skyline.',
    highlights: [
      'Real-time Rapier3D WASM pendulum web-swinging physics',
      'Live speed, altitude, health, and focus HUD telemetry',
      '100% procedurally generated city, character, and effects in code',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'Rapier3D', 'TypeScript'],
    url: 'https://spidermansim.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/spider',
    preview: '/previews/spider.jpg',
    gallery: ['/previews/spider.jpg', '/previews/spider-2.jpg'],
    hostLabel: 'spidermansim.vercel.app',
  },
  {
    id: 'lozzify',
    name: 'Lozzify',
    tagline: 'Classroom countdown timer & curated soundtrack player.',
    description:
      'Classroom timer and soundtrack player featuring custom playlists, MP3 uploads, quick duration presets, and synchronized audio playback.',
    highlights: [
      'Large classroom-readable countdown timer with +1/+5 min controls',
      'Curated focus playlists and custom MP3 upload support',
      'Smooth motion transitions powered by Supabase and React',
    ],
    category: 'Web Apps',
    stack: ['React', 'Supabase', 'Motion'],
    url: 'https://lozzify.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/lozzify',
    preview: '/previews/lozzify.jpg',
    gallery: ['/previews/lozzify.jpg', '/previews/lozzify-2.jpg'],
    hostLabel: 'lozzify.vercel.app',
  },
  {
    id: 'nyc',
    name: 'New York Minute',
    tagline: 'Open-world 3D New York City life sim in the browser.',
    description:
      'Arrive with two suitcases and a little cash, find an apartment, build a career, ride the subway, and write your own New York story in a 3D Manhattan sandbox.',
    highlights: [
      'Full-screen low-poly 3D Manhattan skyline and walkable avenues',
      'Open-ended life simulation with careers, apartments, and transit',
      'Runs directly in desktop browsers with Three.js and WebGL',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://nyc-mu-flame.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Nyc',
    preview: '/previews/nyc.jpg',
    gallery: ['/previews/nyc.jpg', '/previews/nyc-2.jpg'],
    hostLabel: 'nyc-mu-flame.vercel.app',
  },
  {
    id: 'inktrack',
    name: 'InkTrack',
    tagline: 'Hand-inked comic-book 3D arcade racer.',
    description:
      'Drift, boost, loop, and leap across six cel-shaded tracks on land, sea, and sky—complete with daily challenges, ghost replays, garage customization, and a track editor.',
    highlights: [
      'Stylized hand-inked comic shader aesthetic across 6 tracks',
      'Race cars, speedboats, and planes with ghost replays & daily runs',
      'Built-in garage customizer and interactive track editor',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://inktracks.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Inktrack',
    preview: '/previews/inktrack.jpg',
    gallery: ['/previews/inktrack.jpg', '/previews/inktrack-2.jpg'],
    hostLabel: 'inktracks.vercel.app',
  },
  {
    id: 'thesis',
    name: 'Thesis',
    tagline: 'Continuously tradable company narrative markets.',
    description:
      'A market in Narrative Shares—one continuously tradable token per company whose price is anchored to a Narrative Score derived from resolved binary milestone markets.',
    highlights: [
      'Three-layer narrative scoring and milestone market architecture',
      'Interactive financial charts built with Recharts and Next.js',
      'Clean TypeScript & Tailwind analytics interface',
    ],
    category: 'Web Apps',
    stack: ['Next.js', 'Recharts', 'TypeScript'],
    url: 'https://thesis-andrewzyfs-projects.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/thesis',
    preview: '/previews/thesis.svg',
    hostLabel: 'thesis · vercel',
  },
  {
    id: 'ugaopensource',
    name: 'UGA Open Source',
    tagline: 'Student-run library of study notes & flashcards.',
    description:
      'A collaborative student library of class notes, summaries, flashcards, and practice questions organized cleanly by subject.',
    highlights: [
      'Subject-organized study folders for Biology, Economics, and more',
      'Community discussions, updates, and student-written summaries',
      'Fast, editorial reading experience built with React and Vite',
    ],
    category: 'Web Apps',
    stack: ['React', 'Vite', 'TypeScript'],
    url: 'https://ugaopensource.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Ugaopensourcepage',
    preview: '/previews/ugaopensource.jpg',
    gallery: ['/previews/ugaopensource.jpg', '/previews/uospage.jpg'],
    hostLabel: 'ugaopensource.vercel.app',
  },
  {
    id: 'uospage',
    name: 'UGA Open Source Landing',
    tagline: 'Editorial showcase landing page for UGA Open Source.',
    description:
      'A cinematic, forest-green editorial landing page introducing UGA Open Source—complete with interactive browser mockups, flashcard previews, and direct library links.',
    highlights: [
      'Deep forest-green editorial hero with interactive app mockup',
      'Walkthrough of library resources, flashcards, and community',
      'Self-contained single-file Vite + React showcase build',
    ],
    category: 'Web Apps',
    stack: ['React', 'Vite', 'TypeScript'],
    url: 'https://uospage.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Ugaopensourcepage',
    preview: '/previews/uospage.jpg',
    gallery: ['/previews/uospage.jpg', '/previews/ugaopensource.jpg'],
    hostLabel: 'uospage.vercel.app',
  },
  {
    id: 'connectuga',
    name: 'ConnectUGA',
    tagline: 'Classic collegiate campus portal & course hub.',
    description:
      'A 2004 collegiate-styled campus portal featuring official notices, course hubs, assignment submissions, and one-click student and teacher demo logins.',
    highlights: [
      'One-click Demo Student and Demo Teacher login flows',
      'Official notices feed, course hubs, and campus radar',
      'Nostalgic retro collegiate UI built with React and Tailwind',
    ],
    category: 'Web Apps',
    stack: ['React', 'TypeScript', 'Tailwind'],
    url: 'https://connectuga.vercel.app',
    preview: '/previews/connectuga.jpg',
    gallery: ['/previews/connectuga.jpg', '/previews/connectuga-2.jpg'],
    hostLabel: 'connectuga.vercel.app',
  },
  {
    id: 'mp3wanda',
    name: 'MP3 Wanda',
    tagline: 'Cloud music player & listening stats dashboard.',
    description:
      'A sleek dark cloud music player supporting URL imports, local MP3/MP4 files, playback speed, equalizer controls, playlists, and detailed listening stats.',
    highlights: [
      'Import songs via URL or local MP3/MP4 files with backup/restore',
      'Full playback bar with shuffle, loop, speed, and equalizer controls',
      'Built-in listening stats dashboard and liked songs library',
    ],
    category: 'Web Apps',
    stack: ['HTML5', 'JavaScript', 'Web Audio'],
    url: 'https://mp3wanda.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Mp3wanda',
    preview: '/previews/mp3wanda.jpg',
    gallery: ['/previews/mp3wanda.jpg', '/previews/mp3wanda-2.jpg'],
    hostLabel: 'mp3wanda.vercel.app',
  },
  {
    id: 'marineford',
    name: 'Marineford 3D',
    tagline: 'Walkable 3D recreation of Marineford (One Piece).',
    description:
      'Explore One Piece’s Marineford headquarters, crescent bay, seawall, and town in first or third person with stylized PBR rendering and animated ocean waves.',
    highlights: [
      'Walkable 3D headquarters, crescent bay, and seawall',
      'Stylized PBR shaders, custom sky, and animated shoreline foam',
      'First- and third-person exploration powered by Three.js',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'Vite', 'WebGL'],
    url: 'https://marineford-five.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/marineford',
    preview: '/previews/marineford.jpg',
    gallery: ['/previews/marineford.jpg', '/previews/marineford-2.jpg'],
    hostLabel: 'marineford-five.vercel.app',
  },
  {
    id: 'water7',
    name: 'Water 7',
    tagline: 'Walkable 3D canal city from One Piece.',
    description:
      'Stroll across the stone canal walkways, bridges, glowing street lamps, and dock rings of Water 7—complete with Yagara Bulls cruising the waterways.',
    highlights: [
      'Detailed 3D canal city, stone bridges, and dock ring elevation',
      'Glowing yellow street lamps and Yagara Bulls on the water',
      'Smooth browser WebGL exploration on GitHub Pages',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'HTML5'],
    url: 'https://andrewzyf.github.io/water7/',
    githubUrl: 'https://github.com/andrewzyf/water7',
    preview: '/previews/water7.jpg',
    gallery: ['/previews/water7.jpg', '/previews/water7-2.jpg'],
    hostLabel: 'andrewzyf.github.io/water7',
  },
  {
    id: 'enieslobby',
    name: 'Enies Lobby',
    tagline: 'Walkable 3D judicial island above the sea hole.',
    description:
      'The island where the sun never sets—rebuilt in 3D so you can walk from the Sea Train dock across the town and Tower of Law to the Gates of Justice.',
    highlights: [
      'Full island suspended over swirling ocean waterfall rings',
      'Walkable Sea Train dock, Tower of Law, and Bridge of Hesitation',
      'Atmospheric free-camera overview and on-foot exploration',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'HTML5'],
    url: 'https://andrewzyf.github.io/enieslobby/',
    githubUrl: 'https://github.com/andrewzyf/enieslobby',
    preview: '/previews/enieslobby.jpg',
    gallery: ['/previews/enieslobby.jpg', '/previews/enieslobby-2.jpg'],
    hostLabel: 'andrewzyf.github.io/enieslobby',
  },
  {
    id: 'namemash',
    name: 'NameMash',
    tagline: 'Real-time pairwise Elo ranking arena.',
    description:
      'A real-time pairwise ranking platform in the spirit of Facemash, built for names, fictional characters, and brand contenders with live Elo leaderboards.',
    highlights: [
      'Fast head-to-head pairwise voting with Elo Smash Ratings',
      'Invite-gated arena with live leaderboard rankings',
      'Built with React, TypeScript, Vite, and Supabase',
    ],
    category: 'Web Apps',
    stack: ['React', 'Supabase', 'Vite'],
    url: 'https://namemash.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/namemash',
    preview: '/previews/namemash.jpg',
    hostLabel: 'namemash.vercel.app',
  },
  {
    id: 'uncstats',
    name: 'UncStats',
    tagline: 'Thermal-receipt doomscrolling telemetry leaderboard.',
    description:
      'Deadpan thermal-receipt telemetry auditing Instagram Reels doomscrolling—featuring global and squad leaderboards in a crisp monospace receipt UI.',
    highlights: [
      'Deadpan monospace thermal-receipt leaderboard design',
      'Global and School / Squad ranking tabs with live demo feed',
      'Paired with Android Accessibility & iOS Screen Time telemetry',
    ],
    category: 'Experiments',
    stack: ['TypeScript', 'React', 'Vercel'],
    url: 'https://uncstats.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/Uncstats',
    preview: '/previews/uncstats.jpg',
    gallery: ['/previews/uncstats.jpg', '/previews/uncstats-2.jpg'],
    hostLabel: 'uncstats.vercel.app',
  },
  {
    id: 'butterflychaos',
    name: 'Butterfly Chaos',
    tagline: '3D physics chain-reaction roguelike.',
    description:
      'Customize your low-poly character and trigger escalating physics chain reactions across multi-floor arenas to chase high single-floor scores.',
    highlights: [
      'Tactile 3D physics chain-reaction roguelike loop',
      'Live character color and style customizer in the menu',
      'Single-floor score tracking and fast instant replays',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'WebGL', 'JavaScript'],
    url: 'https://butterflychaos.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/butterflychaos',
    preview: '/previews/butterflychaos.jpg',
    gallery: ['/previews/butterflychaos.jpg', '/previews/butterflychaos-2.jpg'],
    hostLabel: 'butterflychaos.vercel.app',
  },
  {
    id: 'clashroyale',
    name: 'Embergate Arena',
    tagline: 'Real-time three-bridge lane strategy game.',
    description:
      'Battle for control over three bridges in an original real-time lane strategy game driven by a deterministic 30 Hz fixed-timestep simulation.',
    highlights: [
      'Deterministic 30 Hz fixed-timestep real-time strategy engine',
      'Deck & Collection builder, shop, trophies, and progression',
      'Cross-platform playable directly in the browser',
    ],
    category: 'Games & 3D',
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3'],
    url: 'https://clashroyale-nu.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/clashroyale',
    preview: '/previews/clashroyale.jpg',
    gallery: ['/previews/clashroyale.jpg', '/previews/clashroyale-2.jpg'],
    hostLabel: 'clashroyale-nu.vercel.app',
  },
  {
    id: 'minecraft2',
    name: 'Voxelcraft',
    tagline: 'Browser voxel sandbox with world saves & export.',
    description:
      'A complete single-file voxel game engine inspired by Minecraft with procedural FBM terrain, chunk-based rendering, and local save/export world support.',
    highlights: [
      'Procedural FBM terrain and chunk-based 3D rendering',
      'Save, load, export, and import worlds directly in browser',
      'Includes dedicated touch-friendly Mobile Edition',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://minecraft2-alpha.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/minecraft2.0',
    mobileUrl: 'https://minecraft2mobile.vercel.app',
    preview: '/previews/minecraft2.jpg',
    gallery: ['/previews/minecraft2.jpg', '/previews/minecraft2-2.jpg'],
    hostLabel: 'minecraft2-alpha.vercel.app',
  },
  {
    id: 'spiderman',
    name: 'Webrunner II',
    tagline: 'Swing the procedural Manhattan night skyline.',
    description:
      'A high-performance single-file 3D web-swinging experience with procedural skyscrapers, custom GLSL shaders, and live speed/altitude HUD.',
    highlights: [
      'Swing where you look across a lit procedural night skyline',
      'Custom GLSL shaders packed into a single fast HTML file',
      'Dedicated touch-optimized Mobile Edition included',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'GLSL', 'HTML5'],
    url: 'https://spiderman-dusky.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/spiderman',
    mobileUrl: 'https://spidermanmobile.vercel.app',
    preview: '/previews/spiderman.jpg',
    gallery: ['/previews/spiderman.jpg', '/previews/spiderman-2.jpg', '/previews/spiderman-mobile.jpg'],
    hostLabel: 'spiderman-dusky.vercel.app',
  },
  {
    id: 'minecraft',
    name: 'WebCraft',
    tagline: 'Classic browser Minecraft engine (PC & Mobile).',
    description:
      'Single-file voxel engine built with HTML5 and Three.js featuring DDA raycasting, Survival and Creative modes, seeded worlds, and a mobile edition.',
    highlights: [
      'Survival and Creative modes with custom world seeds',
      'Fast DDA raycasting and infinite-feeling terrain generation',
      'Available in both Desktop and Mobile touch editions',
    ],
    category: 'Games & 3D',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://minecraft-ashy-rho.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/minecraft',
    mobileUrl: 'https://minecraftmobile.vercel.app',
    preview: '/previews/minecraft.jpg',
    gallery: ['/previews/minecraft.jpg', '/previews/minecraft-2.jpg', '/previews/minecraft-mobile.jpg'],
    hostLabel: 'minecraft-ashy-rho.vercel.app',
  },
  {
    id: 'moneyapp',
    name: 'Money Tracker',
    tagline: 'Lightweight personal finance & savings tracker.',
    description:
      'Clean personal finance dashboard for logging income and expenses, tracking live balances, checking affordability, and monitoring savings goals.',
    highlights: [
      'Fast + Income and + Expense logging with live balance updates',
      'Dedicated Affordability checker, Goals, and Insights tabs',
      'Lightweight zero-bloat web app that loads instantaneously',
    ],
    category: 'Web Apps',
    stack: ['HTML5', 'JavaScript', 'CSS3'],
    url: 'https://moneyapp-plum.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/moneyapp',
    preview: '/previews/moneyapp.jpg',
    gallery: ['/previews/moneyapp.jpg', '/previews/moneyapp-2.jpg'],
    hostLabel: 'moneyapp-plum.vercel.app',
  },
  {
    id: 'fortify',
    name: 'Fortify',
    tagline: '3D browser tactical action prototype.',
    description:
      'A 3D browser action prototype featuring Rookie, Veteran, and Elite difficulty tiers with keyboard and mouse deployment controls.',
    highlights: [
      'Three difficulty tiers: Rookie, Veteran, and Elite',
      'Instant browser deployment over a 3D WebGL canvas',
      'Full keyboard and mouse tactical controls',
    ],
    category: 'Experiments',
    stack: ['Three.js', 'HTML5', 'JavaScript'],
    url: 'https://fortify-six-eta.vercel.app',
    githubUrl: 'https://github.com/andrewzyf/fortify',
    preview: '/previews/fortify.jpg',
    gallery: ['/previews/fortify.jpg', '/previews/fortify-2.jpg'],
    hostLabel: 'fortify-six-eta.vercel.app',
  },
  {
    id: 'facemash',
    name: 'Facemash 2003',
    tagline: 'Retro 2003 pairwise photo ranking engine.',
    description:
      'A faithful 2003-styled pairwise photo ranking engine where users upload their own photos locally for head-to-head Elo matchups.',
    highlights: [
      'Classic 2003 crimson header and head-to-head voting layout',
      'Upload your own photo set locally right in the browser',
      'Instant Elo ranking calculation with zero backend needed',
    ],
    category: 'Experiments',
    stack: ['HTML5', 'JavaScript', 'CSS3'],
    url: 'https://facemash-pearl.vercel.app',
    preview: '/previews/facemash.jpg',
    hostLabel: 'facemash-pearl.vercel.app',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'phylab',
    name: 'PhysicsLab',
    summary: 'Describe physics experiments in plain language to generate 3D sims.',
    status: 'Build Offline',
    githubUrl: 'https://github.com/andrewzyf/Phylab',
    stack: ['TypeScript', 'Three.js'],
  },
  {
    id: 'nitrobowl',
    name: 'Nitrobowl',
    summary: 'Rocket-powered car soccer in the browser with 120 Hz physics.',
    status: 'Build Offline',
    githubUrl: 'https://github.com/andrewzyf/rocket',
    stack: ['Three.js', 'TypeScript', 'Vite'],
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
