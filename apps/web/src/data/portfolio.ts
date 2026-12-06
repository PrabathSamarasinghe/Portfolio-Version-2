export const personalInfo = {
  name: 'Prabhath Samarasinghe',
  firstName: 'Prabhath',
  lastName: 'Samarasinghe',
  titles: [
    'Computer Science & Engineering Undergraduate',
    'Full Stack Developer',
    'AI & Computer Vision Researcher',
    'Cloud & DevOps Enthusiast',
  ],
  tagline:
    'Final-year Computer Science & Engineering undergraduate at the University of Moratuwa. I build scalable full-stack systems, microservices and computer vision solutions with clean architecture and a focus on performance.',
  email: 'prabhaths2001@gmail.com',
  phone: '+94 70 225 4204',
  location: 'Horana, Sri Lanka',
  timezone: 'IST (UTC+5:30)',
  availability: 'Open to software engineering opportunities',
  freelance: false,
  github: 'https://github.com/PrabathSamarasinghe',
  linkedin: 'https://www.linkedin.com/in/prabathsamarasinghe/',
  portfolio: 'https://prabhath.pages.dev/',
};

export const aboutData = {
  photo: '/profile.jpg',

  bio: `I'm a final-year Computer Science & Engineering student at the University of Moratuwa with a strong interest in full-stack engineering, distributed systems and applied computer vision. During my six-month internship at GTN Tech I worked on micro-frontend and microservice applications, building APIs and cloud integrations on AWS.`,

  bio2: `Alongside engineering, I do computer vision research and have a paper on small-object detection in UAV imagery accepted at ICATC 2026. I enjoy working across the stack — from intuitive React interfaces to NestJS/Node services, databases and CI/CD — and I care about clean, maintainable code and systems that perform well under real-world constraints.`,

  education: {
    degree: 'B.Sc. Eng. (Hons) in Computer Science & Engineering',
    school: 'University of Moratuwa',
    year: 'Feb 2023 – Present',
    gpa: '3.67 / 4.0',
  },

  interests: [
    'Distributed Systems',
    'Computer Vision',
    'Microservices & Micro-frontends',
    'Cloud & CI/CD',
    'Edge AI',
  ],
};

export const skills = {
  languages: [
    { name: 'TypeScript', level: 90 },
    { name: 'Python', level: 88 },
    { name: 'JavaScript', level: 88 },
    { name: 'Java', level: 82 },
    { name: 'SQL', level: 82 },
    { name: 'C++', level: 72 },
    { name: 'C', level: 72 },
  ],
  ai: [
    { name: 'Deep Learning', level: 85 },
    { name: 'Computer Vision', level: 85 },
    { name: 'YOLO', level: 85 },
    { name: 'PyTorch', level: 80 },
    { name: 'TensorRT', level: 75 },
    { name: 'TensorFlow Lite', level: 75 },
    { name: 'Quantization', level: 72 },
  ],
  frontend: [
    { name: 'React', level: 90 },
    { name: 'Next.js', level: 85 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'HTML5 / CSS3', level: 92 },
    { name: 'Single-SPA', level: 78 },
    { name: 'Material UI', level: 80 },
  ],
  backend: [
    { name: 'Node.js', level: 88 },
    { name: 'Express.js', level: 86 },
    { name: 'NestJS', level: 82 },
    { name: 'REST APIs', level: 90 },
    { name: 'GraphQL / Apollo', level: 78 },
    { name: 'Spring Boot', level: 76 },
    { name: 'Ballerina', level: 70 },
  ],
  databases: [
    { name: 'PostgreSQL', level: 85 },
    { name: 'Prisma ORM', level: 84 },
    { name: 'MongoDB', level: 80 },
    { name: 'MySQL', level: 82 },
    { name: 'Supabase', level: 80 },
    { name: 'Redis', level: 70 },
  ],
  tools: [
    { name: 'Git & GitLab', level: 92 },
    { name: 'AWS (Cognito, S3, Lambda)', level: 82 },
    { name: 'CI/CD', level: 84 },
    { name: 'Terraform', level: 72 },
    { name: 'Jest', level: 82 },
    { name: 'Postman', level: 88 },
    { name: 'Cursor AI', level: 85 },
  ],
};

export const projects = [
  {
    title: 'SkySight',
    description:
      'A multimodal deep learning framework that detects people reliably in bad weather and low light, combining weather-enhanced RGB imagery with thermal infrared input and a YOLO-based detector.',
    image: '/projects/skysight.png',
    tech: ['Python', 'Deep Learning', 'YOLO', 'Computer Vision', 'TensorRT', 'TensorFlow Lite'],
    github: '',
    demo: '',
    date: 'Aug 2026 – Present',
    role: 'Final Year Project · Group',
    features: [
      'Feature enhancement step for weather-degraded RGB images',
      'Thermal infrared fusion with a YOLO-based detector',
      'Synthetic weather augmentation and small-object detection',
      'Quantization and edge deployment for real-time, offline inference',
    ],
    highlights:
      'Targets reliable people detection in adverse weather and low-light conditions with real-time edge inference.',
    category: 'AI / Computer Vision',
  },
  {
    title: 'Tea Factory Management Platform',
    description:
      'A platform for a tea-leaf factory split into 10 microservices behind an API gateway, covering face-verified attendance, lorry trips and leaf weighing, double-entry accounting, inventory and live monitoring.',
    image: '/projects/tea-factory.png',
    tech: [
      'NestJS',
      'TypeScript',
      'Prisma',
      'Supabase PostgreSQL',
      'Redis',
      'React Native',
      'GitHub Actions',
      'PySide6',
    ],
    github: 'https://github.com/PrabathSamarasinghe/Factory-Management',
    demo: '',
    date: 'Mar 2026 – Present',
    role: 'Individual',
    features: [
      '10 microservices behind an API gateway with a pnpm/Turborepo monorepo',
      'JWT auth, RBAC, maker-checker approvals and field-level encryption',
      'Outbox pattern for reliable events and full audit logs',
      'CI with CodeQL and dependency scanning',
    ],
    highlights:
      'Security-first, event-driven architecture with a Prisma schema per service on Supabase PostgreSQL.',
    category: 'Full Stack / Microservices',
  },
  {
    title: 'Library Management System',
    description:
      'A full-stack system built with microservices and micro-frontends: an API gateway in front of book, borrowing and user services, with four Single-SPA micro-frontends and AWS Cognito authentication.',
    image: '/projects/library-management.png',
    tech: [
      'Single-SPA',
      'React',
      'TypeScript',
      'GraphQL',
      'Node.js',
      'Express.js',
      'Apollo Server',
      'Prisma ORM',
      'AWS Cognito',
      'Jest',
    ],
    github: 'https://github.com/PrabathSamarasinghe/LMS.git',
    demo: '',
    date: 'Jun 2026 – Present',
    role: 'Individual',
    features: [
      'API gateway over book, borrowing and user microservices',
      'Search and filters, due dates and overdue fines',
      'Four Single-SPA micro-frontends: admin, librarian, member, login',
      'Sign-in via AWS Cognito with GraphQL, Prisma and Jest tests',
    ],
    highlights:
      'Demonstrates a micro-frontend + microservice architecture with a real API gateway and managed auth.',
    category: 'Full Stack / Micro-frontends',
  },
  {
    title: 'NextSalesApp',
    description:
      'A business management system that handles PDF invoices, sales charts, customer records and stock tracking with low-stock alerts, plus scheduled email reports.',
    image: '/projects/nextsalesapp.png',
    tech: ['Next.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Nodemailer', 'Vercel'],
    github: 'https://github.com/PrabathSamarasinghe/NextSalesApp.git',
    demo: '',
    date: 'Dec 2025',
    role: 'Individual',
    features: [
      'PDF invoices, sales charts and customer records',
      'Stock tracking with low-stock alerts',
      'Scheduled email reports through Nodemailer',
      'JWT and cookie-based access protection',
    ],
    highlights:
      'Currently migrating the backend to Spring Boot and PostgreSQL.',
    category: 'Full Stack',
  },
  {
    title: 'HireLanka',
    description:
      'A vehicle booking platform built on the MERN stack with role-based access, vehicle and booking CRUD, and an admin analytics dashboard powered by Chart.js.',
    image: '/projects/hirelanka.png',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Chart.js', 'JWT', 'Cloudinary'],
    github: 'https://github.com/Pamudu2002/Quick-Tour.git',
    demo: '',
    date: 'Apr 2025',
    role: 'Group',
    features: [
      'Role-based access with JWT and cookies',
      'Vehicle and booking CRUD',
      'Admin analytics page using Chart.js',
      'Cloudinary image uploads',
    ],
    highlights:
      'End-to-end MERN booking flow with an admin analytics dashboard.',
    category: 'Full Stack / MERN',
  },
  {
    title: 'Spirit11',
    description:
      'A cricket player auction web application built as a group project, with a chatbot, an admin panel and secure authentication. Users participate in player auctions while admins manage the platform and users efficiently.',
    image: '/projects/spirit11.png',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Chatbot'],
    github: '',
    demo: '',
    date: 'Apr 2025',
    role: 'Group',
    features: [
      'Player auctions with secure user interactions',
      '“Chat with Spiriter” chatbot',
      'Admin panel for managing the platform and users',
      'Authentication and protected routes',
    ],
    highlights:
      'Auction platform combining a chatbot, admin management and authentication.',
    category: 'Full Stack / MERN',
  },
  {
    title: 'DewTea',
    description:
      'A tea-selling e-commerce platform built on the MERN stack, with email notifications for admin site changes, product updates and additions. Users can add items to a wishlist, track orders and receive status updates, while admins manage users and view sales reports.',
    image: '/projects/dewtea.png',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Nodemailer'],
    github: '',
    demo: '',
    date: 'Feb 2025',
    role: '',
    features: [
      'Email notifications for admin changes and product updates',
      'Wishlist, order tracking and status updates',
      'Admin user management (suspend, remove, dismiss)',
      'Sales reports with item counts and revenue',
    ],
    highlights:
      'Full MERN e-commerce flow with automated admin notifications and sales reporting.',
    category: 'Full Stack / E-commerce',
  },
  {
    title: 'E-commerce Platform',
    description:
      'An e-commerce platform where I built the front-end and back-end features for the cart summary, product page and checkout, integrating the cart system and handling order processing for a seamless purchase experience.',
    image: '/projects/ecommerce-platform.png',
    tech: ['Next.js', 'MySQL', 'REST API'],
    github: '',
    demo: '',
    date: 'Oct 2024',
    role: '',
    features: [
      'Cart summary, product page and checkout features',
      'Cart system and user interaction handling',
      'Backend integration for order processing',
      'Seamless, responsive purchase experience',
    ],
    highlights:
      'End-to-end cart and checkout experience with backend order processing.',
    category: 'Full Stack / E-commerce',
  },
];

export const experience = [
  {
    title: 'Software Engineering Intern',
    company: 'GTN Tech — ESS Team',
    duration: 'Nov 2025 – May 2026',
    location: 'Sri Lanka',
    description: [
      'Worked on micro-frontends and microservices for enterprise applications in the ESS team.',
      'Wrote APIs and database integrations, and used AWS services including Lambda.',
      'Took part in an agile team and used Cursor AI as part of the day-to-day workflow.',
    ],
    tech: ['Micro-frontends', 'Microservices', 'Node.js', 'AWS Lambda', 'REST APIs', 'Cursor AI'],
  },
  {
    title: 'Software Developer (Part-Time)',
    company: 'WIWIS AI — Startup',
    duration: 'Feb 2025 – Jun 2025',
    location: 'Sri Lanka',
    description: [
      'Built full-stack web applications with other developers, focusing on responsive layouts and page performance.',
      'Reviewed code and followed the team’s development standards.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Full Stack'],
  },
];

export const education = [
  {
    institution: 'University of Moratuwa',
    qualification: 'B.Sc. Eng. (Hons) in Computer Science & Engineering',
    period: 'Feb 2023 – Present',
    detail: 'Current GPA: 3.67 / 4.0',
    badge: 'UoM',
  },
  {
    institution: 'Trinity College Kandy',
    qualification: 'GCE A/L 2021 — 3 A’s',
    period: '2012 – 2021',
    detail: 'Z-Score 2.2257 · Island Rank 425 · District Rank 21 · O/L 2017: 7 A’s, 1 B, 1 S',
    badge: 'TCK',
  },
];

export const achievements = [
  {
    title: 'Paper Accepted',
    event: 'ICATC 2026',
    description:
      '“MERLIN-YOLO: A Parameter-Efficient Small-Object Detector for UAV Imagery”, University of Kelaniya',
  },
  {
    title: '2nd Runners-Up',
    event: 'SDG Youth Challenge 2026',
    description: 'Team SkySight — ICBI, University of Kelaniya',
  },
  {
    title: 'Top 10',
    event: 'SpiritX 2025',
    description: 'Team CodeMasters — MoraSpirit 360, University of Moratuwa',
  },
  {
    title: 'Finalist',
    event: 'DevQuest, CODEFEST 2024',
    description: 'Tertiary Category, SLIIT',
  },
  {
    title: 'Best Pillar Member',
    event: 'MoraSpirit Special Projects',
    description: 'Awarded December 2024',
  },
  {
    title: 'Participant',
    event: 'Ballerina Coding Challenge',
    description: 'IEEE Student Branch & WSO2, Sep – Nov 2024',
  },
];

export const leadership = [
  {
    role: 'Student Representative',
    organization: 'Dept. of Computer Science & Engineering, University of Moratuwa',
    period: 'Jan 2025 – May 2026',
    description: 'Represented students of the CSE department and liaised with academic staff.',
  },
  {
    role: 'Special Projects Pillar Member',
    organization: 'MoraSpirit',
    period: '2024 – 2026',
    description: 'Contributed to special projects; received the Best Pillar Member Award (Dec 2024).',
  },
  {
    role: 'Logistics Committee Leader',
    organization: 'SLIoT Challenge 2025',
    period: '2025',
    description: 'Led logistics operations for the challenge.',
  },
  {
    role: 'Logistics Committee Member',
    organization: 'CSE 40 (2025)',
    period: '2025',
    description: 'Supported logistics planning and execution.',
  },
  {
    role: 'Academic Pillar Member',
    organization: 'ENIGMA 2024',
    period: '2024',
    description: 'Contributed to academic-pillar activities and events.',
  },
  {
    role: 'Event Committees',
    organization: 'CSE Hit the Grounds, Mavisuru, MoraXtream 9.0 & IEEE Xtream 18.0',
    period: '2024 – 2026',
    description:
      'Served on organizing committees, including publicity, and performed at Mavisuru 2024.',
  },
];

export const githubStats = {
  username: 'PrabathSamarasinghe',
  name: 'Prabhath Samarasinghe',
  avatar: '',
  profileUrl: 'https://github.com/PrabathSamarasinghe',
  totalRepos: 24,
  totalStars: 0,
  totalContributions: 0,
  streak: 0,
  topLanguages: [
    { name: 'TypeScript', percentage: 38 },
    { name: 'JavaScript', percentage: 24 },
    { name: 'Python', percentage: 20 },
    { name: 'Java', percentage: 10 },
    { name: 'Other', percentage: 8 },
  ],
  contributionData: generateContributionData(),
  featuredProjects: [],
};

function generateContributionData() {
  const data: Array<Array<{ date: string; contributionCount: number }>> = [];
  const today = new Date();
  const currentDate = new Date(today);
  currentDate.setDate(currentDate.getDate() - (52 * 7 - 1)); // Start from 52 weeks ago

  for (let week = 0; week < 52; week++) {
    const weekData: Array<{ date: string; contributionCount: number }> = [];
    for (let day = 0; day < 7; day++) {
      // Deterministic pseudo-pattern so the fallback graph is stable between renders.
      const seed = (week * 7 + day) * 2654435761;
      const rand = ((seed >>> 0) % 100) / 100;
      let count = 0;
      if (rand < 0.3) count = 0;
      else if (rand < 0.5) count = 1;
      else if (rand < 0.7) count = 2;
      else if (rand < 0.85) count = 3;
      else count = 4;

      const dateStr = currentDate.toISOString().split('T')[0];
      weekData.push({
        date: dateStr,
        contributionCount: count,
      });
      currentDate.setDate(currentDate.getDate() + 1);
    }
    data.push(weekData);
  }
  return data;
}
