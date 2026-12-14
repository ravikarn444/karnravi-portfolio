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
  link?: string;
};

export const designs: Design[] = [
  { image: '/Design%20Work/Yaab.png', alt: 'YAAB logo' },
  { image: '/Design%20Work/Artboard%201.png', alt: 'Design artwork' },
  { image: '/Design%20Work/Poster.png', alt: 'Poster design' },
  { image: '/Design%20Work/Poster%202.png', alt: 'Poster design 2' },
  { image: '/Design%20Work/Ticketing%20app.png', alt: 'Ticketing app UI' },
  {
    image: '/Design%20Work/Leadership%20Transition%20Handover%20Guide.png',
    alt: 'Leadership Transition Handover Guide',
    link: 'https://www.yuwa.org.np/uploads/files/resource/resource_file/176898599219253.pdf',
  },
  {
    image: '/Design%20Work/Annual%20Report.png',
    alt: 'Annual Report',
    link: 'https://www.yuwa.org.np/uploads/files/report/report_file/176898611777541.pdf',
  },
  { image: '/Design%20Work/UI1.png', alt: 'UI design' },
  { image: '/Design%20Work/Shoe%20app.png', alt: 'Shoe app UI' },
  { image: '/Design%20Work/Banner%201.png', alt: 'Banner design' },
  { image: '/Design%20Work/Sticker.png', alt: 'Sticker design' },
  { image: '/Design%20Work/YALC%20Tshirt.png', alt: 'YALC T-shirt design' },
  {
    image: '/Design%20Work/1.png',
    alt: 'Social media design',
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

export const about: string[] = [
  'I’m Ravi Karn — a designer and communications professional based in Kathmandu, working where design, video, and impact storytelling meet.',
  'As Digital & Communication Officer at Aafanta Nepal, I lead social campaigns and produce podcasts, videos, and field documentation on GBV, human trafficking, and safe migration. Before that, I managed communication and visibility for YUWA’s ERI-SID programme alongside the EU, International IDEA, and Plan International Nepal.',
  'From annual reports and handover guides to reels, posters, and websites, I turn complex ideas into clear visuals and stories that reach people — and start conversations.',
];

// About-page intro framing — EDIT YOUR TEXT HERE.
// Casual, first-person framing (greeting → playful lines → story → downtime).
// Change any line below and the About page updates; layout stays the same.
export const aboutIntro = {
  heading: "hey! I’m Ravi. 👋",
  tagline: 'what is this, my portfolio?',
  subline: 'designer & communications storyteller by day 🌞 — photographer, film nerd and café hopper after hours 🌘 (def not a Batman yet 🦇)',
  paragraphs: [
    'greetings, visitors! 👋 I’m your friendly neighbourhood designer & communications professional based in Kathmandu, Nepal. My journey started around information management and design — tinkering with how ideas look, read, and travel — before life, like all good projects, took me into campaigns, publications, podcasts, and field stories.',
    'I’ve worn many hats along the way: from communication & visibility at YUWA alongside the EU, International IDEA, and Plan International Nepal, to now leading digital communication at Aafanta Nepal — social campaigns, videos, and documentation on GBV, human trafficking, and safe migration.',
    'In my downtime, I fully embrace my inner explorer. I’m usually out with a camera chasing light around Kathmandu, deep into a film or series with music on, or catching up with friends and family over coffee. Whether it’s swapping story ideas, photography tips, or debating the perfect film — let’s nerd out together!',
  ],
  funLabels: [
    '📷 Kathmandu — exploring with a camera',
    '🎬 Films & music — on repeat',
    '☕ Friends & family — café time',
  ],
};

export const skills: string[] = [
  'Social media & digital campaigns',
  'Video editing & scripting (Premiere Pro, CapCut)',
  'Publication & report design (InDesign)',
  'Graphic design for print & digital',
  'Photography & field documentation',
  'UI design (Figma)',
  'Content strategy & storytelling',
  'Stakeholder communication & event coverage',
];

export type GalleryPhoto = {
  image: string;
  alt: string;
  caption?: string;
};

// About-page photo gallery — a small auto-scrolling strip (left to right,
// pauses on hover). To add your own photos: drop image files into
// `public/gallery/` and add a line like
// { image: '/gallery/my-photo.jpg', alt: '...', caption: '...' } here.
// The first entries below are placeholders from the existing site.
export const galleryPhotos: GalleryPhoto[] = [
  { image: '/ravi-portrait.jpg', alt: 'Portrait of Ravi Karn', caption: 'Ravi Karn' },
  { image: '/video-thumbnails/suna-saathi-ep28.jpg', alt: 'Suna Saathi podcast episode still', caption: 'Suna Saathi podcast' },
  { image: '/video-thumbnails/propose-to-the-planet.jpg', alt: 'Propose to the Planet video still', caption: 'Propose to the Planet' },
  { image: '/video-thumbnails/no-shame-just-facts.jpg', alt: 'No Shame, Just Facts video still', caption: 'No Shame, Just Facts' },
  { image: '/Design%20Work/Podcast%20thumbnail.png', alt: 'Podcast artwork', caption: 'Podcast artwork' },
  { image: '/Design%20Work/Podcast%20thumbnail%202.png', alt: 'Podcast artwork 2', caption: 'In the studio' },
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
