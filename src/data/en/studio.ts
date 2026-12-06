// English version of data/studio.ts. Same structure; only the texts change.
import { startYear } from '../site';
import { studio } from '../studio';
import { siteEn } from './site';

const years = new Date().getFullYear() - startYear;

export const studioEn = {
  ...studio,
  base: '/en',
  detail: 'Design studio · Curitiba, BR',
  role: 'Design studio',
  nav: [
    { label: 'Home', href: '/', exact: true },
    { label: 'Works', href: '/works' },
    { label: 'About', href: '/about' },
  ],
  footerLabel: `Design studio · since ${startYear}`,

  hero: {
    lead: 'Brands and digital products',
    rest: 'for companies that want to be remembered.',
    about: `I’m Eduardo, a designer for ${years} years. I lead your project end to end, from visual identity to website and campaigns, with a network of partners when the project calls for it.`,
    primary: 'Start a project',
    secondary: 'See works',
  },

  clients: { ...studio.clients, label: 'Brands that have worked with me' },

  audiences: {
    label: 'Who it’s for',
    intro: 'Tailored projects for three kinds of clients.',
    items: [
      { title: 'Small and medium businesses', text: 'That need a professional brand and a digital presence that lives up to what they deliver, without building a design team.' },
      { title: 'Startups and fintechs', text: 'That need brand and product speaking the same language: identity, landing page and interfaces ready to grow.' },
      { title: 'Agencies and studios', text: 'That need a senior partner to strengthen the team on branding, UX/UI and motion projects, delivered on time.' },
    ],
  },

  process: {
    label: 'Process',
    intro: 'A clear path from first contact to delivery, with you following every step.',
    steps: siteEn.aboutPage.approach,
  },

  about: {
    label: 'Who takes care of your project',
    lead: 'Hi, I’m Eduardo.',
    rest: `A designer for ${years} years, passionate about brands, interfaces and well-crafted campaigns.`,
    text: [
      'I lead every project closely and, when it calls for it, I bring in trusted partners. You always talk to someone who understands your business, which makes the process faster, more honest and much closer.',
      'I focus on detail without overcomplicating things. My goal is to create brands that make sense, connect with people and make them say “that’s it!”.',
    ],
    stats: [
      { value: `${years}+`, label: 'years of design' },
      { value: studio.about.stats[1].value, label: 'brands served' },
      { value: '1,000+', label: 'projects delivered' },
    ],
  },

  faq: {
    label: 'FAQ',
    items: [
      { q: 'How much does a project cost?', a: 'It depends on the scope. After a quick conversation about what you need, I send a proposal with fixed scope, timeline and investment, with no surprises along the way.' },
      { q: 'How long does it take?', a: 'A visual identity takes 3 to 6 weeks on average; a website or landing page, 2 to 5 weeks. The schedule for each stage is in the proposal.' },
      { q: 'Do you work with clients outside Curitiba?', a: 'Yes. I work with companies from all over Brazil and abroad. Meetings are online and you follow everything in real time.' },
      { q: 'What do I get at the end?', a: 'All open and final files, organized, with usage guidelines. For websites and interfaces, layouts ready for development or the published website.' },
      { q: 'How do we start?', a: 'Tell me about your project through the form. I reply within one business day to schedule a call.' },
    ],
  },

  aboutPage: {
    ...studio.aboutPage,
    eyebrow: 'Eduardo Araújo',
    title: 'I believe design is a brand’s greatest differentiator.',
    ai: {
      label: 'How the work happens',
      lead: 'Made by humans.',
      rest: 'Accelerated by AI.',
      human: {
        title: 'What people do',
        items: ['Strategy and positioning', 'Concept and central idea', 'Art direction', 'Judgment and final decisions', 'The conversation with you'],
      },
      machine: {
        title: 'What AI speeds up',
        items: ['Research and references', 'Variations and tests', 'Mockups and applications', 'Motion and video', 'Prototypes and websites'],
      },
      note: 'Less time on repetitive tasks, more time thinking about what matters. You get it faster, without giving up the judgment of the person who designs.',
    },
    philosophy: {
      label: 'My philosophy',
      sub: 'The principles behind every project.',
      statement: 'Design makes your value clear in how people recognize your {brand} and use your {product}. Together, they give customers a reason to choose you and to come back.',
      principles: [
        { icon: 'eye', title: 'Personality', text: 'Every business has its strengths. I turn them into a visual language people recognize as yours, from afar.' },
        { icon: 'clarity', title: 'Clarity', text: 'People need to understand what you offer and how to use it. I make complex products easy to navigate and important decisions simple to make.' },
        { icon: 'rings', title: 'Continuity', text: 'The website’s promise has to be kept inside the product. I connect brand, website and interface so the experience is the same from the first click to daily use.' },
      ],
    },
    expectLabel: 'What you can expect',
    beliefs: [
      { title: 'Direct conversation', text: 'You talk directly to the person leading the project, from briefing to delivery. With no layers in between, decisions stay connected and the project moves with less back and forth.' },
      { title: 'A brand with its own face', text: 'The goal is for you to be recognized from afar. Every proposal starts from your business, not from trends or ready-made templates.' },
      { title: 'Everything ready to use', text: 'You get guidelines, organized files and components so your team can apply and evolve the brand on its own.' },
    ],
    collage: 'One direction. Many hands.',
    fronts: {
      title: ['One studio.', 'Two fronts.'],
      items: [
        { tag: 'Brand', title: 'A reason to choose you', text: 'Visual identity, websites, campaigns and motion, together, so your brand stands out and grows.' },
        { tag: 'Product', title: 'Making the complex feel simple', text: 'Interfaces for web and mobile, from landing pages to platforms, from discovery to launch.' },
      ],
      practice: 'In practice',
      cases: [
        { slug: 'artta', text: 'Brand, landing page and digital platforms for a fintech', tags: ['Branding', 'UX/UI', 'Landing page'] },
        { slug: 'sabores', text: 'Identity and campaigns for Curitiba’s food scene', tags: ['Visual identity', 'Campaigns'] },
      ],
    },
    stats: {
      label: 'The result of a decade of work',
      items: [
        { value: `${years} years`, label: 'designing brands and products' },
        { value: '500+', label: 'brands served' },
        { value: '1,000+', label: 'projects delivered' },
      ],
    },
    cta: {
      title: 'Shall we talk about your project?',
      text: 'Tell me what you need. I reply within one business day.',
      button: 'Start a project',
    },
  },
};
