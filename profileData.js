/**
 * Default profile + skill content. Used as an instant, offline-friendly
 * fallback so the site looks complete even before Firebase is configured
 * (see src/firebase/config.js). When Firebase is wired up, the same shapes
 * are read from Firestore and override these values.
 */

export const defaultProfile = {
  name: 'Pinku Developer',
  role: 'Full-Stack Developer & UI Designer',
  tagline:
    'I craft fast, accessible, high-impact web experiences that help startups and creators ship products people love.',
  bio: `Hey, I'm Pinku — a self-driven web and app developer focused on building practical websites, interactive tools, and responsive digital experiences. I enjoy turning ideas into clean, working products for local businesses, creators, and freelance clients.

I focus on clear structure, smooth UI interactions, and reliable performance across desktop and mobile screens. Whether I'm building web apps, testing new workflows, or refining UI details, I like keeping things straightforward and functional. Open to freelance projects and collaboration.`,
  location: 'Giridih, Jharkhand',
  availability: true,
  photoUrl:
    'https://ui-avatars.com/api/?name=Pinku+Developer&background=4f46e5&color=fff&size=400&bold=true',
  resumeUrl: '',
  email: 'Pdas30175@gmail.com',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    behance: 'https://behance.net',
    fiverr: 'https://fiverr.com',
    upwork: 'https://upwork.com',
    twitter: 'https://x.com',
  },
  stats: [
    { label: 'Projects shipped', value: '24+' },
    { label: 'Years building', value: '4' },
    { label: 'Technologies', value: '18' },
    { label: 'Happy clients', value: '11' },
  ],
}

export const skillCategories = ['Frontend', 'Backend', 'Design', 'Tools', 'Soft Skills']

export const defaultSkills = [
  { id: 'react', name: 'React', category: 'Frontend', level: 'Advanced', iconName: 'Code2', order: 1 },
  { id: 'next', name: 'Next.js', category: 'Frontend', level: 'Advanced', iconName: 'Code2', order: 2 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 'Advanced', iconName: 'Palette', order: 3 },
  { id: 'ts', name: 'TypeScript', category: 'Frontend', level: 'Intermediate', iconName: 'Code2', order: 4 },
  { id: 'node', name: 'Node.js', category: 'Backend', level: 'Intermediate', iconName: 'Server', order: 5 },
  { id: 'firebase', name: 'Firebase', category: 'Backend', level: 'Advanced', iconName: 'Database', order: 6 },
  { id: 'express', name: 'Express', category: 'Backend', level: 'Intermediate', iconName: 'Server', order: 7 },
  { id: 'postgres', name: 'PostgreSQL', category: 'Backend', level: 'Beginner', iconName: 'Database', order: 8 },
  { id: 'figma', name: 'Figma', category: 'Design', level: 'Advanced', iconName: 'PenTool', order: 9 },
  { id: 'ui', name: 'UI/UX Design', category: 'Design', level: 'Advanced', iconName: 'Layout', order: 10 },
  { id: 'motion', name: 'Motion Design', category: 'Design', level: 'Intermediate', iconName: 'Sparkles', order: 11 },
  { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 'Advanced', iconName: 'GitBranch', order: 12 },
  { id: 'vite', name: 'Vite', category: 'Tools', level: 'Intermediate', iconName: 'Zap', order: 13 },
  { id: 'vercel', name: 'Vercel', category: 'Tools', level: 'Intermediate', iconName: 'Rocket', order: 14 },
  { id: 'comm', name: 'Communication', category: 'Soft Skills', level: 'Advanced', iconName: 'MessagesSquare', order: 15 },
  { id: 'team', name: 'Teamwork', category: 'Soft Skills', level: 'Advanced', iconName: 'Users', order: 16 },
  { id: 'problem', name: 'Problem Solving', category: 'Soft Skills', level: 'Advanced', iconName: 'Puzzle', order: 17 },
]