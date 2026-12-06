// English version of data/site.ts. Same structure; only the texts change.
// Links, slugs, names and numbers come from the Portuguese file.
import { site, startYear } from '../site';

const years = new Date().getFullYear() - startYear;

const sector: Record<string, string> = {
  'Mercado financeiro': 'Financial services',
  Gastronomia: 'Food & dining',
  Outdoor: 'Outdoor',
  'Consultoria financeira': 'Financial consulting',
  'Corretora de seguros': 'Insurance brokerage',
  'Revenda de veículos': 'Car dealership',
  Semijoias: 'Jewelry',
  Moda: 'Fashion',
  Agronegócio: 'Agribusiness',
};
const discipline: Record<string, string> = {
  'Branding e UX/UI': 'Branding & UX/UI',
  'Identidade Visual': 'Visual Identity',
  Branding: 'Branding',
};

export const siteEn = {
  ...site,
  role: 'Senior Designer',
  whatsappText: 'Hi Eduardo! I found your website and would like to talk about a project.',


  hero: {
    lead: 'Multidisciplinary Senior Designer:',
    rest: 'visual identity, UX/UI, campaigns, websites and motion design.',
    about: `Passionate about brands, interfaces and well-crafted campaigns. For ${years} years I have helped companies bring ideas to life, whether a visual identity, an app or an entire campaign.`,
  },

  about: {
    ...site.about,
    label: 'About',
    lead: 'Hi, I’m Eduardo.',
    rest: 'Since 2015 I have helped companies from different industries build consistent brands across every touchpoint, from visual identity to website, from campaigns to motion. I have worked at an agency, led design teams and I take care of every project from concept to delivery.',
    stats: [{ value: String(years), suffix: '+', label: 'years of experience' }],
    brandsLabel: 'Brands I’ve worked with',
  },

  aboutPage: {
    intro: {
      lead: 'Hi, I’m Eduardo.',
      rest: `Senior Designer based in Curitiba, Brazil, leading every design area of a brand. For ${years} years I have turned ideas into brands, interfaces and campaigns.`,
    },
    side: [
      { label: 'Tools', items: ['Figma', 'Photoshop', 'Illustrator', 'After Effects', 'Premiere Pro', 'Cinema 4D', 'Blender'] },
      { label: 'Artificial Intelligence', items: ['Creative Direction', 'Visual Manipulation', 'AI for Motion', 'Vibe Coding', 'Automation'] },
      { label: 'Skills', items: ['Art direction', 'Team leadership', 'Agile methods', 'Client communication', 'Attention to detail', 'Problem solving'] },
      { label: 'Languages', items: ['Portuguese, native', 'English, intermediate (improving)'] },
    ],
    heading: { before: 'From sketch to delivery:', pills: ['brands', 'interfaces', 'campaigns'], after: 'that make sense.' },
    paragraphs: [
      'I hold a degree in Advertising from Universidade Positivo and specialized in Graphic Design and UX/UI at EBAC. I have worked in design since 2015 and, along the way, I have been part of an agency, run my own studio and worked for different business groups.',
      'I started at Agência Allano, with visual identity, artwork and illustration. At Hascunho, my studio, I began leading branding, website and campaign projects. Over time I took on broader fronts: I coordinated designers, created websites, landing pages, trade show booths and videos, and became responsible for every design area of the companies I work for.',
      'I focus on detail without overcomplicating things. My goal is to create brands that make sense, connect with people and make them say “that’s it!”.',
    ],
    approachLabel: 'How I work',
    approach: [
      { title: 'Immersion', text: 'I understand the business, the audience and the problem before opening any tool. Good solutions start with good questions.' },
      { title: 'Concept', text: 'I turn what I learned into a central idea that guides every visual decision, from the brand to the last piece.' },
      { title: 'Design', text: 'I develop the visual system and the pieces with attention to detail, testing and refining until every element has a reason to be there.' },
      { title: 'Delivery', text: 'I organize files, guidelines and components so the team can apply and evolve the work on their own.' },
    ],
  },

  services: {
    label: 'Services',
    intro: 'End-to-end design for brands that need to communicate clearly at every touchpoint.',
    items: [
      {
        slug: 'identidade-visual',
        title: 'Visual Identity',
        description: 'Creating and evolving brands, from concept to a complete visual system, with guidelines that keep them consistent in any application.',
        tags: ['Logo and symbol', 'Visual system', 'Brand guidelines', 'Rebranding', 'Stationery and applications'],
      },
      {
        slug: 'ux-ui',
        title: 'UX/UI Design',
        description: 'Interfaces for websites, landing pages and apps, from information architecture to final layout, designed to be clear, accessible and easy to use.',
        tags: ['Information architecture', 'Wireframes and flows', 'Web and mobile UI', 'Responsive design', 'Developer handoff'],
      },
      {
        slug: 'campanhas',
        title: 'Campaigns',
        description: 'Complete campaigns for launches and brand activations, with pieces for social media, digital media, events and print.',
        tags: ['Creative concept', 'Social media', 'Digital media', 'Booths and events', 'Print materials'],
      },
      {
        slug: 'no-code',
        title: 'No-code',
        description: 'Websites and landing pages published without depending on development, ready for the team to edit the content on their own.',
        tags: ['Corporate websites', 'Landing pages', 'Editable CMS', 'Animations and interactions', 'Publishing'],
      },
      {
        slug: 'motion',
        title: 'Motion Design',
        description: 'Animation for brands, interfaces and social media, plus video shooting and editing, to bring movement and rhythm to communication.',
        tags: ['Logo animation', 'Motion for social media', 'Microinteractions', 'Video editing', 'Audiovisual'],
      },
    ],
  },

  experience: {
    label: 'Experience',
    items: [
      {
        company: 'Grupo SBA',
        role: 'Multidisciplinary Senior Designer',
        period: 'Current',
        description: 'Responsible for every design front of two brands in the financial market. I lead visual identity, UX/UI, campaigns, social media, motion and audiovisual, keeping communication consistent across every touchpoint.',
      },
      {
        company: 'Grupo Ergon',
        role: 'Multidisciplinary Designer',
        period: '2025 — 2026',
        description: 'Responsible for every design front of the group’s companies. I worked end to end, from visual identity and campaigns to digital presence, with landing pages and responsive interfaces.',
      },
      {
        company: 'Grupo Exati',
        role: 'Mid-level Graphic Designer',
        period: '2021 — 2024',
        description: 'Websites and landing pages (UX/UI), infographics, e-books, trade show booths, videos and social media content, plus pieces for internal communication. I also coordinated other designers on the team.',
      },
      {
        company: 'Hascunho',
        role: 'Founder and Designer',
        period: '2018 — 2025',
        description: 'My own studio, run in parallel. Branding, website and campaign projects for brands from different industries, from concept to delivery: identity and visual system, corporate websites and pieces for social and media.',
      },
      {
        company: 'Agência Allano',
        role: 'Designer and Illustrator',
        period: '2015 — 2018',
        description: 'Visual identities for the agency’s clients, from logo to applications, plus final artwork for print and digital pieces and illustrations for brands from different industries.',
      },
    ],
  },

  education: {
    label: 'Education',
    items: [
      { title: 'Advertising', subtitle: 'Universidade Positivo · Curitiba', period: '2020 — 2024' },
      { title: 'Graphic Design', subtitle: 'EBAC', period: '2020 — 2022' },
      { title: 'UX/UI Professional Program', subtitle: 'EBAC', period: '2020' },
      { title: 'Logo Design', subtitle: 'Domestika', period: '2019' },
    ],
  },

  footer: { ...site.footer, kicker: 'Ready to start?', title: 'Get in touch' },

  contact: { intro: 'Tell me a bit about your project', submit: 'Send via WhatsApp' },

  cta: { role: 'Senior Designer', lead: 'Have a project in mind?', rest: 'Let’s talk.' },

  portrait: {
    title: 'From visual identity to interface: one brand, from the first contact to the last click.',
    cta: 'Get in touch',
  },

  works: site.works.map((w) => ({ ...w, sector: sector[w.sector] ?? w.sector, discipline: discipline[w.discipline] ?? w.discipline })),
};
