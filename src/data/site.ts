const name = 'Prince Jonas Nalog';
const title = 'Aspiring Full-Stack Developer';

export const site = {
  name,
  initials: 'PJ',
  skipLink: 'Skip to content',
  title,
  description:
    'Prince Jonas Nalog is an aspiring full-stack developer in Rizal, Philippines, open to internships and junior roles.',
  metadata: {
    imagePath: '/social.png',
    imageAlt: `${name}, ${title}`,
    imageWidth: 1200,
    imageHeight: 630,
    twitterCard: 'summary_large_image',
  },
  notFound: {
    title: 'Page not found',
    code: '404',
    description: 'This page could not be found.',
    homeLink: 'Back to home',
  },
  about: [
    'My interests include full-stack development, software engineering, and building practical systems that solve meaningful problems.',
    "I value clean design, reliable functionality, and continuous learning. I'm currently expanding my technical skills through academic and personal projects while preparing for a career in software development.",
  ],
  education: {
    label: 'Education',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'ICCT Colleges, Cainta Campus',
    graduation: 'Expected 2027',
  },
  positioning:
    "I'm an aspiring Full-Stack Developer based in Rizal, Philippines. I enjoy turning ideas into practical web applications, solving real-world problems, and continuously improving my craft as a developer.",
  location: { region: 'Rizal', country: 'Philippines' },
  availability: 'Open to internships and junior roles',
  github: { label: 'GitHub', href: 'https://github.com/P-Jonas' },
  linkedin: {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prince-jonas-nalog-405647354',
  },
  email: 'princejonasnalog@gmail.com',
  photo: {
    alt: `Portrait of ${name}`,
  },
  index: {
    label: 'On this page',
    primaryLabel: 'Main navigation',
    items: [
      { id: 'featured-project', label: 'Featured project', nav: 'Projects' },
      {
        id: 'about',
        label: 'About',
        nav: 'About',
      },
      { id: 'skills', label: 'Skills', nav: 'Skills' },
      { id: 'contact', label: 'Contact', nav: 'Contact' },
    ],
  },
  theme: {
    label: 'Color theme',
    choices: [
      { id: 'light', label: 'Light theme' },
      { id: 'dark', label: 'Dark theme' },
      { id: 'system', label: 'System theme' },
    ],
  },
  activity: {
    heading: 'GitHub activity',
    unavailable: 'The contribution calendar is currently unavailable.',
    profile: 'View GitHub profile',
    calendar: 'GitHub contribution calendar',
    daily: 'Daily contribution counts',
    updated: 'Last updated',
    cached: 'Cached snapshot',
    less: 'Less',
    more: 'More',
    weekHint: 'Scroll to see earlier or later weeks.',
    keyboardHint: 'Use the arrow keys to explore days.',
  },
  experience: {
    id: 'leadership-and-workshops',
    label: 'Leadership and workshops',
    organization: 'ICCT Cisco Student Organization',
    role: 'Project Manager, 2023–2025',
    contribution:
      'I coordinated project timelines and resources for student teams.',
    workshops:
      'I helped lead two workshops in 2024 on Arduino radar and Cisco Packet Tracer.',
  },
  skills: [
    {
      label: 'Used in the thesis prototype',
      items: [
        'JavaScript',
        'React',
        'React Router',
        'Node.js',
        'Express',
        'MySQL and SQL',
        'Axios',
        'Chart.js',
        'HTML',
        'CSS',
        'Git and GitHub',
      ],
    },
    { label: 'Used in coursework', items: ['Java', 'Python'] },
    {
      label: 'Also on CV',
      items: [
        'Debugging and troubleshooting',
        'team coordination',
        'time management',
      ],
    },
  ],
  contact: {
    purpose: 'Email me or connect with me on LinkedIn.',
    cv: {
      label: 'CV',
      kind: 'PDF',
    },
  },
  study: {
    slug: 'drug-test-scheduling',
    path: '/projects/drug-test-scheduling/',
    link: 'Read the case study',
  },
  specification: {
    role: 'Role',
    team: 'Team',
    scope: 'Scope',
    stack: 'Stack',
    status: 'Status',
    data: 'Data',
    limits: 'Limits',
    source: 'Source code',
  },
} as const;
