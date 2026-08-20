/**
 * ================================================================
 *  PORTFOLIO CONTENT FILE | EDIT THIS, NOTHING ELSE
 * ================================================================
 *  This is the ONLY file you need to edit to fill the website
 *  with your own content. Every section reads from here, so once
 *  you replace the placeholders the whole site updates.
 *
 *  Rules of thumb:
 *  - Keep the same structure (same keys, same array shapes).
 *  - Only change the values, never rename the exports.
 *  - Set image fields to '' (empty string) to use the built-in
 *    placeholder instead.
 *  - Put your own images in the /public folder and reference
 *    them like: photo: '/photo.jpg'
 * ================================================================
 */

export const site = {
  name: 'Minahil Tayyab', // shown in navbar, hero & footer
  initials: 'MT', // used as avatar placeholder until you add a photo
  role: 'WordPress Developer', // short title, shown under your name
  tagline: 'I build fast, secure and easy-to-manage WordPress websites.',
  email: 'minahaltayyab13123@gmail.com', // used in the contact section
  phone: '0309 9989022', // shown in the contact section; set '' to hide
  location: 'Lahore, Pakistan', // or "Remote / Worldwide"
  resumeUrl: '', // e.g. '/resume.pdf', put the PDF in /public, or use a Google Drive link
  socials: [
    { name: 'linkedin', url: 'https://www.linkedin.com/in/minahil-tayyab-37a59b1ab' },
    // Available names: linkedin, twitter, facebook, instagram, dribbble
  ],
}

export const hero = {
  greeting: "Hi, I'm",
  // Job titles that rotate in the hero (changes every few seconds)
  roles: [
    'WordPress Developer',
    'Elementor Specialist',
    'WooCommerce Specialist',
  ],
  description:
    "I build fast, responsive WordPress websites, from trading platforms to clothing stores. 4+ years of experience across agencies and freelance work, backed by a Master's in Computer Science from UET Lahore.",
  primaryCta: { label: 'View My Work', href: '#projects' },
  secondaryCta: { label: 'Contact Me', href: '#contact' },
  // Shown inside the code-editor card on the right side of the hero.
  // You can put any snippet here. PHP makes sense for WordPress. Use \n for line breaks.
  codeSnippet:
    "<?php\n// Built with WordPress by Minahil Tayyab\nadd_action('after_setup_theme', function () {\n    add_theme_support('post-thumbnails');\n    register_nav_menus([\n        'primary' => 'Main Menu',\n    ]);\n});",
}

export const stats = [
  { value: '4+', label: 'Years of Experience' },
  { value: '75+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' }, // adjust to your real count
  { value: '3.71', label: "Master's CGPA (UET)" },
]

export const about = {
  // Add a photo to /public (e.g. public/photo.jpg) and set photo: '/photo.jpg'
  // Leave empty to show a circle with your initials instead.
  photo: '',
  paragraphs: [
    "I'm a WordPress Developer from Lahore, Pakistan, with a Master's in Computer Science from UET Lahore. My journey started with a web development internship at Interns Pakistan in 2021, and since then I've built and maintained WordPress websites for agencies, businesses and my own freelance clients.",
    'I focus on clean, fast and responsive websites, including Elementor builds and WooCommerce stores for clients in trading, construction, recruitment and fashion. When I’m not coding, I enjoy exploring new front-end tools.',
  ],
  highlights: [
    "Master's in Computer Science, UET Lahore (CGPA 3.71)",
    '4+ years building WordPress websites across agencies and freelance',
    'freeCodeCamp certified: Responsive Web Design & JavaScript Algorithms',
    'Clean, responsive code: HTML, CSS, Bootstrap, JavaScript, SQL',
  ],
  languages: ['Urdu', 'English'],
}

export const services = [
  {
    icon: '🏢', // any emoji works
    title: 'Business & Corporate Websites',
    description:
      'Professional WordPress websites for businesses of every kind, from corporate and construction to recruitment and more.',
  },
  {
    icon: '🧩',
    title: 'Elementor & Page Builders',
    description:
      'Pixel-perfect pages with Elementor and add-ons, structured so you can update them yourself without breaking anything.',
  },
  {
    icon: '🛒',
    title: 'WooCommerce Stores',
    description:
      'Full online-store setup: product pages, checkout, payment gateways, shipping and store performance tuning.',
  },
  {
    icon: '⚡',
    title: 'Speed & SEO Optimization',
    description:
      'Caching, image optimization, clean code and Core Web Vitals fixes to get your site loading fast and ranking well.',
  },
  {
    icon: '🛠️',
    title: 'Maintenance & Support',
    description:
      'Updates, backups, uptime monitoring, security hardening and small fixes, so you can focus on your business.',
  },
  {
    icon: '🚚',
    title: 'Website Migration',
    description:
      'Zero-downtime migrations from any host or platform to WordPress, with SEO preserved and nothing lost.',
  },
]

export const skills = [
  { name: 'WordPress Development', level: 95 },
  { name: 'Elementor Pro', level: 92 },
  { name: 'Elementor', level: 88 },
  { name: 'HTML / CSS', level: 90 },
  { name: 'WooCommerce', level: 88 },
  { name: 'Bootstrap', level: 85 },
  { name: 'JavaScript', level: 80 },
  { name: 'GitHub', level: 80 },
  { name: 'UI/UX & Figma', level: 80 },
  { name: 'SQL', level: 75 },
]

export const tools = [
  'Figma',
  'Joomla',
  'Visual Studio',
  'VS Code',
  'Trello',
]

export const certificates = [
  'Responsive Web Design (freeCodeCamp)',
  'JavaScript Algorithms & Data Structures (freeCodeCamp)',
  'Web Development (Interns Pakistan)',
  'Core Organizer, UET-ACM Technical Symposium 1.0',
]

export const experience = [
  {
    role: 'WordPress Developer',
    company: 'ZeeTech Limited',
    period: 'Oct 2023 to Present',
    points: [
      '3 years at ZeeTech, including 2 years leading the web team.',
      'Lead web development projects and manage multiple WordPress websites for the company and its clients.',
      'Configure themes and plugins, optimize performance, and maintain website security.',
    ],
  },
  {
    role: 'WordPress Developer',
    company: 'Pace Pakistan Limited',
    period: 'Apr 2023 to Oct 2023',
    points: [
      'Created and maintained multiple WordPress websites end-to-end.',
    ],
  },
  {
    role: 'Freelancer',
    company: 'Self-employed',
    period: 'Jul 2022 to Present',
    points: [
      'Delivered freelance web development projects with WordPress, Joomla and Bootstrap.',
      'Provided content writing for client websites and blogs.',
    ],
  },
  {
    role: 'Associate Frontend Developer',
    company: 'Hussain Chauhdry Consultancy',
    period: '', // dates aren't listed on the resume. Add them here and the badge appears.
    points: [
      'Worked on SAP Business One and Crystal Reports for business clients.',
      'Developed frontend solutions with Visual Studio and Visual Studio Code.',
    ],
  },
  {
    role: 'Web Developer Intern',
    company: 'Interns Pakistan',
    period: 'Jan 2021 to Feb 2022',
    points: [
      'Developed a COVID-19 information website.',
      'Built a shopping app in WordPress as part of daily coding challenges.',
      'Worked with HTML, CSS, Bootstrap and JavaScript.',
    ],
  },
]

export const education = [
  {
    degree: "Master's in Computer Science",
    school: 'University of Engineering & Technology (UET), Lahore',
    period: 'Sep 2023 to Aug 2025',
    detail: 'CGPA: 3.71',
  },
  {
    degree: "Bachelor's in Computer Science",
    school: 'University of Engineering & Technology (UET), Lahore',
    period: 'Sep 2018 to May 2022',
    detail: 'CGPA: 3.10',
  },
  {
    degree: 'ICS Physics',
    school: 'Punjab College, Gujranwala',
    period: 'Sep 2016 to Jun 2018',
    detail: '',
  },
]

export const projects = [
  {
    title: 'Union AI',
    category: 'Trading / AI',
    description:
      'AI trading platform with automated bots and real-time trading signals, plus iOS and Android app downloads.',
    tags: ['WordPress', 'Elementor Pro', 'Custom Plugin'],
    // Add a screenshot to /public/projects/ and set image: '/projects/my-project.png'
    // Leave empty to show the built-in placeholder.
    image: '/projects/union-ai.png',
    liveUrl: 'https://theunion-ai.com/', // set '' to hide the button
    repoUrl: '', // set '' to hide the button
  },
  {
    title: 'Invest Flow AI',
    category: 'Trading / AI',
    description:
      'Multilingual AI investment platform for tracking and analyzing digital asset markets, published in four languages.',
    tags: ['WordPress', 'Elementor Pro', 'TranslatePress'],
    image: '/projects/invest-flow-ai.png',
    liveUrl: 'https://investflowai.net/',
    repoUrl: '',
  },
  {
    title: 'Pro Trade Finance',
    category: 'Trading / AI',
    description:
      'Landing site for an AI trading app with a multi-step lead generation flow and broker signup funnel.',
    tags: ['WordPress', 'Elementor Pro', 'Lead Generation'],
    image: '/projects/pro-trade-finance.png',
    liveUrl: 'https://protradefinance.com/',
    repoUrl: '',
  },
  {
    title: 'Quantaryx AI',
    category: 'Trading / AI',
    description:
      'AI trading platform with real-time market data and an interactive comparison calculator built with custom JavaScript.',
    tags: ['WordPress', 'Elementor Pro', 'JavaScript'],
    image: '/projects/quantaryx-ai.png',
    liveUrl: 'https://quantaryxai.com/',
    repoUrl: '',
  },
  {
    title: 'Tradvio AI',
    category: 'Trading / AI',
    description:
      'AI trading platform built as a React single-page app with a live chat widget and self-hosted fonts.',
    tags: ['React', 'Vite', 'JavaScript'],
    image: '/projects/tradvio-ai.png',
    liveUrl: 'https://www.tradvioai.com/',
    repoUrl: '',
  },
  {
    title: 'Smart Wise Solutions',
    category: 'Business Services',
    description:
      'UK consultancy site for business cost-saving services, with a free-quote lead form, custom coded in PHP.',
    tags: ['PHP', 'HTML / CSS', 'JavaScript'],
    image: '/projects/smart-wise-solutions.png',
    liveUrl: 'https://swsolutions.co.uk/',
    repoUrl: '',
  },
]

export const testimonials = [
  {
    quote:
      'Working with Minahil was a great experience. She understood our requirements and created a professional, modern website that perfectly represents our business. Highly recommended for anyone looking for a reliable and skilled WordPress developer.',
    name: 'Usama',
    role: 'Archkit Group',
  },
  {
    quote:
      'Absolutely loved the website! The design is elegant, professional, and exactly what I had envisioned. The whole process was smooth and hassle-free.',
    name: 'Sadia',
    role: 'Mehlaz',
  },
  {
    quote:
      'Great experience from start to finish! The website looks modern, professional, and perfectly showcases our brand. Highly recommended!',
    name: 'Zain',
    role: 'Frutana',
  },
]

export const contact = {
  heading: "Let's Work Together",
  description:
    'Have a project in mind, a site that needs fixing, or just want to say hi? My inbox is always open, and I usually reply within 24 hours.',
}
