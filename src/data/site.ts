// Central content for the portfolio. Edit text here without touching layout code.

export const site = {
  name: 'Ravi Karn',
  logo: 'RK.',
  role: 'Designer and Creative Professional',
  tagline:
    "I'm a designer and creative professional with a passion for creating engaging and visually stunning experiences. I enjoy editing videos, designing experiences, and telling stories through data and art.",
  heroImage: '/ravi.png',
  location: 'Kathmandu, Nepal',
  phone: '+977 9824289055',
  email: 'ravikarn444@gmail.com',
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
  href: string;
};

export const videos: Video[] = [
  {
    thumbnail: '/Design%20Work/Podcast%20thumbnail.png',
    title: 'Documentary Short',
    href: 'https://youtu.be/OKcY3WjlLVU',
  },
  {
    thumbnail: '/Design%20Work/Podcast%20thumbnail%202.png',
    title: 'Social Media Reel',
    href: 'https://youtu.be/JLkIDMS1H-c',
  },
];

export const about: string[] = [
  'Hey! I am Ravi Karn, a designer and creative professional who works at the intersection of design, video, and storytelling.',
  'I transform ideas into engaging visuals, whether it’s designing graphics, crafting publications, editing videos, or building content strategies that connect with people. My work focuses on creating clear, impactful communication through visual design and digital media.',
  'From graphic design and publication layout to video editing, scripting, and social media content strategy, I enjoy turning complex ideas into compelling visuals and stories that inspire engagement and meaningful conversations.',
];

export const skills: string[] = [
  'Video editing & scripting for videos',
  'Visual design for social media & campaigns',
  'Publication and report design (Adobe InDesign)',
  'Graphic design for digital & print materials',
  'Social media Management & content creation',
  'Photography & event documentation',
  'Designing UI Interface for Mobile',
];
