/**
 * Default project content. Used as the offline fallback (see src/firebase/config.js)
 * and as the shape reference for Firestore documents in the `projects` collection.
 */

export const defaultProjects = [
  {
    id: 'nebula-dashboard',
    title: 'Nebula Analytics Dashboard',
    shortDescription:
      'A real-time analytics dashboard with interactive charts, role-based access, and a responsive layout.',
    fullDescription:
      'Nebula is a SaaS analytics dashboard built for small product teams. It surfaces KPIs, funnels, and retention metrics in a single, fast interface. I designed and built the entire frontend, including an accessible charting system and a themable design language.',
    techTags: ['React', 'TypeScript', 'Tailwind', 'Recharts', 'Firebase'],
    category: 'Web App',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    images: [],
    featured: true,
    order: 1,
    problem: 'Small teams were juggling 3–4 tools to understand their product metrics.',
    solution: 'Unified dashboards with real-time updates and shareable reports.',
    role: 'Frontend Developer & UI Designer',
    outcome: 'Cut weekly reporting time by ~60% for pilot teams.',
  },
  {
    id: 'lumen-portfolio',
    title: 'Lumen Studio Portfolio',
    shortDescription:
      'A buttery-smooth, animated portfolio site for a boutique design studio with scroll-driven storytelling.',
    fullDescription:
      'Lumen is a marketing site for a design studio. The brief called for motion that feels premium without sacrificing performance or accessibility. I built a modular component system, optimized assets for a sub-2.5s LCP, and added scroll-linked animations.',
    techTags: ['Next.js', 'Framer Motion', 'Tailwind', 'Vercel'],
    category: 'Website',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    images: [],
    featured: true,
    order: 2,
    problem: 'The studio needed a site as distinctive as their work but fast enough to rank.',
    solution: 'A motion-first design system with aggressive asset optimization.',
    role: 'Full-Stack Developer',
    outcome: 'Lighthouse 96+ across the board and a 2x increase in inbound leads.',
  },
  {
    id: 'pulse-task-app',
    title: 'Pulse Task Manager',
    shortDescription:
      'A keyboard-first task manager with offline support, quick-add, and delightful micro-interactions.',
    fullDescription:
      'Pulse is a lightweight productivity app I built to explore offline-first architecture. It syncs to Firebase when online, caches locally when not, and supports a full keyboard workflow for power users.',
    techTags: ['React', 'Firebase', 'PWA', 'CSS'],
    category: 'Web App',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    images: [],
    featured: true,
    order: 3,
    problem: 'Existing to-do apps felt slow and required a constant connection.',
    solution: 'An offline-first PWA with instant, local-first interactions.',
    role: 'Solo Developer',
    outcome: '1k+ installs in the first month with a 4.8★ average rating.',
  },
  {
    id: 'craft-commerce',
    title: 'Craft Commerce Storefront',
    shortDescription:
      'A headless e-commerce storefront for a handmade goods brand with a custom cart and checkout flow.',
    fullDescription:
      'Craft is a storefront for an independent maker. I built a fast, accessible shopping experience with a custom cart, product filtering, and a streamlined checkout that works beautifully on mobile.',
    techTags: ['React', 'Stripe', 'Tailwind', 'Node.js'],
    category: 'Website',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    images: [],
    featured: false,
    order: 4,
    problem: 'The brand was losing mobile shoppers to a slow, clunky checkout.',
    solution: 'A rebuilt, mobile-first storefront with a one-page checkout.',
    role: 'Full-Stack Developer',
    outcome: 'Mobile conversion up 34% after launch.',
  },
  {
    id: 'atlas-notes',
    title: 'Atlas Notes',
    shortDescription:
      'A markdown-based note-taking app with backlinks, full-text search, and a clean, distraction-free UI.',
    fullDescription:
      'Atlas is a personal knowledge tool. It focuses on speed and focus: instant search, bidirectional links between notes, and a calm writing surface. Built as a single-page React app with a local-first data layer.',
    techTags: ['React', 'IndexedDB', 'TypeScript'],
    category: 'Web App',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    images: [],
    featured: false,
    order: 5,
    problem: 'Note apps were either too heavy or too simplistic to build a second brain.',
    solution: 'A focused, local-first editor with instant search and backlinks.',
    role: 'Solo Developer',
    outcome: 'Used daily by the builder and a growing group of beta testers.',
  },
  {
    id: 'solstice-brand',
    title: 'Solstice Brand System',
    shortDescription:
      'A complete visual identity and component library for a climate-tech startup, from logo to UI kit.',
    fullDescription:
      'Solstice needed a brand from scratch. I delivered a logo, color system, typography scale, and a Figma component library that engineers could translate directly into code.',
    techTags: ['Figma', 'Design System', 'Branding'],
    category: 'Design',
    liveUrl: '',
    repoUrl: 'https://github.com',
    images: [],
    featured: false,
    order: 6,
    problem: 'The startup had a great product but no coherent brand or UI system.',
    solution: 'A complete, documented design system ready for implementation.',
    role: 'Product Designer',
    outcome: 'Unified brand across web, pitch deck, and product UI.',
  },
]