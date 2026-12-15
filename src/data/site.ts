// Central content for the portfolio. Edit text here without touching layout code.

export const site = {
  name: 'Ravi Karn',
  logo: 'RK.',
  role: 'Designer & Communications Professional',
  tagline:
    "I'm a designer and communications professional crafting campaigns, publications, and video stories for development initiatives across Nepal — with a focus on inclusion, youth, and positive social change.",
  currently: 'Digital & Communication Officer',
  heroImage: '/ravi-portrait.jpg',
  location: 'Kathmandu, Nepal',
  phone: '+977 9824289055',
  email: 'ravikarn.work@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/ravi-karn-576733231/',
    instagram: 'https://www.instagram.com/design.ravii/',
  },
};

export type Software = {
  name: string;
  icon: string;
};

export const software: Software[] = [
  { name: 'Photoshop', icon: 'https://upload.wikimedia.org/wikipedia/commons/a/af/Adobe_Photoshop_CC_icon.svg' },
  { name: 'Illustrator', icon: 'https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Illustrator_CC_icon.svg' },
  { name: 'Lightroom', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b6/Adobe_Photoshop_Lightroom_CC_logo.svg' },
  { name: 'Canva', icon: '/Software%20image/canva.svg' },
  { name: 'Premiere Pro', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/40/Adobe_Premiere_Pro_CC_icon.svg' },
  { name: 'CapCut', icon: '/Software%20image/capcut.svg' },
  { name: 'Figma', icon: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
  { name: 'InDesign', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Adobe_InDesign_CC_icon.svg' },
  { name: 'Notion', icon: '/Software%20image/notion.svg' },
];

export type Design = {
  image: string;
  alt: string;
  title?: string;
  category?: string;
  featured?: boolean;
  link?: string;
};

export const designs: Design[] = [
  { image: '/Design%20Work/Yaab.png', alt: 'YAAB logo', title: 'YAAB Logo', category: 'Brand identity' },
  { image: '/Design%20Work/Artboard%201.png', alt: 'Penguin flat illustration', title: 'Penguin Illustration', category: 'Illustration' },
  { image: '/optimized/poster.jpg', alt: 'Poster design', title: 'Campaign Poster', category: 'Campaign poster' },
  { image: '/optimized/poster-2.jpg', alt: 'Poster design 2', title: 'Campaign Poster II', category: 'Campaign poster' },
  { image: '/optimized/ticketing-app.jpg', alt: 'Ticketing app UI', title: 'Ticketing App', category: 'UI design', featured: true },
  {
    image: '/optimized/leadership-transition-handover-guide.jpg',
    alt: 'Leadership Transition Handover Guide',
    title: 'Leadership Transition Handover Guide',
    category: 'Publication',
    featured: true,
    link: 'https://www.yuwa.org.np/uploads/files/resource/resource_file/176898599219253.pdf',
  },
  {
    image: '/optimized/annual-report.jpg',
    alt: 'Annual Report',
    title: 'Annual Report',
    category: 'Publication',
    featured: true,
    link: 'https://www.yuwa.org.np/uploads/files/report/report_file/176898611777541.pdf',
  },
  { image: '/Design%20Work/UI1.png', alt: 'UI design concept', title: 'Interface Concept', category: 'UI design' },
  { image: '/optimized/shoe-app.jpg', alt: 'Shoe app UI', title: 'Shoe App UI', category: 'UI design' },
  { image: '/optimized/banner-1.jpg', alt: 'Banner design', title: 'Beyond the Classroom Banner', category: 'Campaign banner' },
  { image: '/optimized/sticker.jpg', alt: 'Sticker design', title: 'Sticker Design', category: 'Print design' },
  { image: '/optimized/yalc-tshirt.jpg', alt: 'YALC T-shirt design', title: 'YALC T-shirt', category: 'Apparel design' },
  {
    image: '/optimized/election-observer.jpg',
    alt: 'Election observer social media campaign',
    title: 'Election Observer Campaign',
    category: 'Social media campaign',
    featured: true,
    link: 'https://www.instagram.com/p/DTfFbiBDtXZ/?img_index=1',
  },
];

export type Video = {
  thumbnail: string;
  title: string;
  channel: string;
  href: string;
};

export const videos: Video[] = [
  {
    thumbnail: '/video-thumbnails/propose-to-the-planet.jpg',
    title: 'Propose to the Planet',
    channel: 'YUWA · Climate campaign',
    href: 'https://youtu.be/OKcY3WjlLVU',
  },
  {
    thumbnail: '/video-thumbnails/no-shame-just-facts.jpg',
    title: 'No Shame, Just Facts',
    channel: 'YUWA · Youth talk',
    href: 'https://youtu.be/JLkIDMS1H-c',
  },
  {
    thumbnail: '/video-thumbnails/suna-saathi-ep28.jpg',
    title: 'Suna Saathi — Ep. 28',
    channel: 'Plan International Nepal',
    href: 'https://youtu.be/A6WDk8iMvd4',
  },
];

export type RoleLink = {
  label: string;
  href: string;
};

export type Role = {
  title: string;
  org: string;
  period: string;
  current?: boolean;
  points: string[];
  links?: RoleLink[];
};

export const experience: Role[] = [
  {
    title: 'Digital & Communication Officer',
    org: 'Aafanta Nepal',
    period: 'Sep 2026 — Present',
    current: true,
    points: [
      'Leading social campaigns, reels, and awareness content on GBV, human trafficking, and safe migration.',
      'Producing podcasts, video, and field documentation — from interviews to success stories.',
      'Designing branding and visibility materials, and managing social platforms and META accounts.',
    ],
  },
  {
    title: 'Communication, Documentation & Learning Assistant',
    org: 'YUWA',
    period: 'Mar 2025 — Aug 2026',
    points: [
      'Managed visibility for ERI-SID and core programmes in partnership with the EU, International IDEA, and Plan International Nepal.',
      'Designed Annual Report 2025-26, Annual Report 2024-25, and the Leadership Transition Handover Guideline.',
      'Created content for the CURIeA Cohort, edited podcasts, and kept YUWA’s website current.',
    ],
    links: [
      { label: 'Annual Report', href: 'https://www.yuwa.org.np/uploads/files/report/report_file/176898611777541.pdf' },
      { label: 'Handover Guideline', href: 'https://www.yuwa.org.np/uploads/files/resource/resource_file/176898599219253.pdf' },
      { label: 'Campaign film', href: 'https://youtu.be/OKcY3WjlLVU' },
    ],
  },
  {
    title: 'QA Intern',
    org: 'Bidhee Pvt. Ltd.',
    period: 'Nov 2024 — Feb 2025',
    points: [
      'Tested web and software products, documented bugs, and shared clear feedback with the development team.',
      'Applied QA standards and testing workflows in a professional tech environment.',
    ],
  },
  {
    title: 'Campus Director',
    org: 'Hult Prize — Birgunj Public College',
    period: 'Aug 2023 — Aug 2024',
    points: [
      'Led the on-campus Hult Prize programme with the Hult Prize Foundation and Education First.',
      'Mentored student teams through ideation, pitching, and early-stage venture development.',
    ],
  },
  {
    title: 'Youth Champion',
    org: 'YUWA — Youth Access Project',
    period: 'Aug 2023 — Jun 2024',
    points: [
      'Promoted youth-friendly access to SRHR information and safe abortion services in Birgunj.',
      'Facilitated community sessions and created digital content to reduce stigma.',
    ],
    links: [
      { label: 'Youth talk film', href: 'https://youtu.be/JLkIDMS1H-c' },
    ],
  },
];

// Homepage proof + specialization (edit here).
export const specialties: string[] = [
  'Development communications',
  'Publications & reports',
  'Video & podcasts',
  'Campaign design',
];

// Homepage "What I do" services (edit here).
export type Service = {
  title: string;
  text: string;
  points: string[];
};

export const services: Service[] = [
  {
    title: 'Communications design',
    text: 'Campaigns and visuals that make development programmes clear, human, and memorable — from social packs to field stories.',
    points: ['Social campaigns', 'Branding & visibility', 'Posters & banners'],
  },
  {
    title: 'Publications & reports',
    text: 'Annual reports, guides, and handovers designed to be read and used — not just filed away.',
    points: ['Annual reports', 'Guidelines & handovers', 'Booklets & fact sheets'],
  },
  {
    title: 'Video & podcasts',
    text: 'Reels, interviews, and podcast episodes that carry real voices — scripted, edited, and ready to publish.',
    points: ['Video editing', 'Podcast production', 'Field documentation'],
  },
];

export const about: string[] = [
  'I’m Ravi Karn — a designer and communications professional based in Kathmandu, working where design, video, and impact storytelling meet.',
  'As Digital & Communication Officer at Aafanta Nepal, I lead social campaigns and produce podcasts, videos, and field documentation on GBV, human trafficking, and safe migration. Before that, I managed communication and visibility for YUWA’s ERI-SID programme alongside the EU, International IDEA, and Plan International Nepal.',
  'From annual reports and handover guides to reels, posters, and websites, I turn complex ideas into clear visuals and stories that reach people — and start conversations.',
];

// About-page intro framing — EDIT YOUR TEXT HERE.
// Casual, first-person framing (greeting → playful lines → story → downtime).
// Change any line below and the About page updates; layout stays the same.
export const aboutIntro = {
  heading: 'hey there! I’m Ravi. 👋',
  // Bold line under the heading.
  tagline: 'creative communicator by profession, curious about almost everything, and a little bit of everything in between.',
  // Italic line shown under the photo strip.
  subline: 'designing things, capturing moments, telling stories, and occasionally figuring out what I’m doing with my life.',
  welcome: 'welcome to my little corner of the internet!',
  paragraphs: [
    'I’m a creative professional from Nepal who enjoys turning ideas into visuals and moments into stories. My journey started with technology and Information Management, but somewhere along the way, creativity took over. Plot twist!',
    'From graphic design and photography to video production, digital campaigns, and storytelling, I’ve explored quite a few creative paths. I’ve had the opportunity to work with organisations like YUWA and Aafanta Nepal, creating content and stories around people, communities, and social change.',
  ],
  outsideHeading: 'outside the creative zone 🎬',
  outsideParagraphs: [
    'When I’m not designing or editing, you’ll probably find me with a camera, listening to music, watching movies, travelling, or laughing at a stand-up show. I’m also a regular Netflix explorer (finishing a series is a different story).',
    'Big fan of good conversations, random adventures, and Friends reruns. Basically, a little Chandler’s humour, Michael Scott’s confidence, and Batman’s disappearing skills.',
  ],
  nextHeading: 'so, what’s next? 🚀',
  nextParagraphs: [
    'Still learning, still exploring, and always looking for the next interesting thing to create.',
    'Take a look around, explore my work, and feel free to say hello. Who knows? Maybe we’ll create something awesome together.',
  ],
  closing: 'stay curious, keep creating, and enjoy the plot. ✌️',
};

// About-page "Craft & build" pills — short skill/tool labels (edit here).
export const skills: string[] = [
  'Communications design',
  'Social campaigns',
  'Publications & reports',
  'Video editing',
  'Podcasts',
  'Photography',
  'Field documentation',
  'UI design',
  'Storytelling',
  'Premiere Pro',
  'Photoshop',
  'Illustrator',
  'Figma',
  'InDesign',
  'CapCut',
  'Canva',
];

export type GalleryPhoto = {
  image: string;
  alt: string;
  caption?: string;
};

// About-page photo strip — small portrait frames scrolling left to right
// inside the text margins, pausing on hover. To add/replace photos, drop
// image files into `public/gallery/` and list them here.
export const galleryPhotos: GalleryPhoto[] = [
  { image: '/gallery/photo-01.jpg', alt: 'Ravi Karn smiling outdoors among trees' },
  { image: '/gallery/photo-02.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-03.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-04.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-05.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-06.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-07.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-08.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-09.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-10.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-11.jpg', alt: 'Ravi Karn' },
  { image: '/gallery/photo-12.jpg', alt: 'Ravi Karn in sunglasses with snow-capped mountains behind' },
  { image: '/gallery/photo-13.jpg', alt: 'Ravi Karn standing at a mountain viewpoint with snow-capped peaks behind' },
];

export const education: string[] = [
  'Bachelor’s in Information Management — Birgunj Public College',
  'Management (+2) — Birgunj Public College',
];

export const training: string[] = [
  'Digital Safety & Security — RNW Media & RNTC (with RHRN)',
  'Capacity Building & Leadership Coaching — Impact Hub Kathmandu',
  'Fundamentals of UI/UX Design — Coursera',
  'WordPress — Birgunj Public College',
  'Assuring Rights & Access to Safe Abortion',
  'Safe Abortion & SRHR Inception — YUWA',
];
