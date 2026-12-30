// Every case study shown on the site, in display order. <case-list> uses this
// for the home page and for "More Work", so add or reorder case studies here.
//
// image: 960x720. For cards with a video, it is the video's first frame.
const caseStudies = [
  {
    id: 'askchron',
    title: 'AskChron',
    href: '/pages/askchron.html',
    image: '/images/chronicle/ask-chron-card.webp',
    desc: 'AI-powered research assistant trained on more than 130,000 Chronicle news articles and opinion pieces',
  },
  {
    id: 'chronicle-redesign',
    title: 'Redesigning Chronicle.com',
    href: '/pages/chronicle-redesign.html',
    image: '/images/chronicle/header-card.webp',
    video: '/images/chronicle/header-card.mp4',
    desc: 'A design system that survived a mid-project rebrand, and the adaptive header we built with it',
  },
  {
    id: 'lost-canyon',
    title: 'Lost Canyon Imports',
    href: '/pages/lostcanyonimports.html',
    image: '/images/lostcanyon/lost-canyon-card.webp',
    video: '/images/lostcanyon/lost-canyon-card.mp4',
    desc: 'A sustainable ecommerce site focused on endangered traditional crafts and the communities that make them',
  },
  {
    id: 'pay-ready',
    title: 'Pay Ready',
    href: '/pages/pay-ready.html',
    image: '/images/pay-ready-card.webp',
    // Shown publicly, so keep confidential details out of it
    desc: 'B2B financial software for property management (password required)',
  },
];
