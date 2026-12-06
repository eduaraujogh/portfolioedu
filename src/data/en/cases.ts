// English version of data/cases.ts. Same structure; only the texts change.
import type { Case } from '../cases';
import type { Work } from '../site';

export const casesEn: Record<Work['slug'], Case> = {
  artta: {
    client: 'Artta',
    clientLabel: 'Company',
    role: 'Senior Designer',
    services: 'Branding, UX/UI, calculator and landing page, presentations',
    labels: ['The company', 'The project'],
    challenge:
      'Artta is a fintech regulated by the Central Bank of Brazil that offers financial solutions for businesses, from credit to payment methods.',
    solution:
      'An end-to-end design project: the brand and the guidelines that govern its use, the profit calculator and its landing page, the company presentations, and the interfaces of its main digital platforms, the latter in partnership with the product team.',
    chapters: [
      {
        id: 'marca',
        title: 'Brand',
        kicker: 'Guidelines and applications',
        text: 'I organized the brand into a complete brand book, from tone of voice to applications, and brought it to every touchpoint: badges, business cards, stationery, giveaways, events and the app. The graphic element comes from a 70° angle, the slope of growth, and goes with the tagline “Para negócios que não param” (For businesses that never stop).',
        shots: [
          { label: 'Badges' },
          { label: 'Business cards' },
          { label: 'Tote bag and mug' },
          { label: 'Stationery' },
          { label: 'Event banners' },
          { label: 'Posters' },
          { label: 'App and notification' },
          { label: 'Brand book', full: true },
        ],
      },
      {
        id: 'calculadora',
        title: 'Profit calculator and landing page',
        kicker: 'Partner acquisition',
        text: 'A profit calculator and the landing page built around it, designed to attract companies that want to offer financial services under their own brand. In four short steps, the company describes how it operates, sees how much it could earn and requests a proposal from the sales team right away. Splitting the calculation into steps made a financial simulation feel like a conversation, not a form.',
        shots: [
          { label: 'Landing page on desktop' },
          { label: 'Calculator: steps and result', full: true },
          { label: 'Landing page on mobile' },
        ],
      },
      {
        id: 'plataformas',
        title: 'Digital platforms',
        kicker: 'UX/UI · In partnership with the product team',
        text: 'Together with the product team, I designed the interfaces of Artta’s main platforms: internet banking, the partner portal and the onboarding for new clients. In onboarding, opening a business account, which used to take up to 7 days, can now be completed in 2 minutes.',
        result: { from: '7 days', to: '2 min', label: 'for a business to open an account through onboarding' },
        shots: [
          { label: 'Internet banking', ratio: 16 / 10 },
          { label: 'Partner portal', ratio: 16 / 10 },
          { label: 'Onboarding', ratio: 16 / 10 },
        ],
      },
      {
        id: 'apresentacoes',
        title: 'Presentations',
        kicker: 'Corporate and sales',
        text: 'The company’s corporate and sales presentations, built on the visual system from the brand book, to present Artta and each of its products in the same language.',
        shots: [{ label: 'Presentation slides', full: true }],
      },
    ],
    results: [
      'A single identity, applied from the badge to the app and documented in a complete brand book.',
      'A profit calculator that turns a landing page visit into a proposal request for the sales team.',
      'Business account opening cut from up to 7 days to 2 minutes in the new onboarding.',
      'Internet banking, partner portal and onboarding sharing the brand’s visual language.',
      'Corporate and sales presentations built on the same visual system.',
    ],
    closing: [{ label: 'Presentation at an event', full: true }],
  },
  sba: {
    client: 'Grupo SBA',
    services: 'Visual identity, internal communications',
    labels: ['The group', 'The project'],
    challenge:
      'Grupo SBA brings together two companies in the financial market, Artta and SBcrédito. With both of them growing, the group lacked a brand that would represent it without competing with either one, and that would give the people working at both companies the feeling of being part of a single whole.',
    solution:
      'I created the group’s brand and brought it in-house: the corporate identity, which sits alongside the two brands, and an internal communications program that puts the brand into the team’s daily routine.',
    chapters: [
      {
        id: 'marca',
        title: 'Brand',
        kicker: 'Corporate identity',
        text: 'A symbol of interlocking rings, in a gradient from blue to aqua, set with the Figtree typeface. The logo appears alongside Artta and SBcrédito and extends into covers, backgrounds and patterns that bring unity to the two companies.',
        shots: [
          { label: 'Outline logo on the gradient', full: true },
          { label: 'Logo on a dark background' },
          { label: 'Logo on a light background' },
          { label: 'Brand covers and backgrounds', full: true },
          { label: 'Pattern applied to the lanyard', full: true },
        ],
      },
      {
        id: 'interna',
        title: 'Internal communications',
        kicker: 'Internal marketing · Mais fortes juntos (Stronger together)',
        text: 'For the people who work at the group, the brand became a welcome kit and an internal campaign. The concept “Mais fortes juntos” (Stronger together) is printed on the T-shirts, and the identity reaches the items the team uses every day: badge, mug, water bottle, tote bag, mouse pad and even socks.',
        shots: [
          { label: 'Team wearing the group T-shirts' },
          { label: 'Badges' },
          { label: 'Mugs' },
          { label: 'Water bottles' },
          { label: 'Tote bag' },
          { label: 'Mouse pad' },
          { label: 'Socks' },
          { label: 'Photo shoot with the kit' },
        ],
      },
    ],
    concept: 'One structure. Two brands. One purpose.',
    results: [
      'A group brand that unites Artta and SBcrédito without competing with either of them.',
      'A welcome kit and an internal campaign that bring the brand into the team’s daily routine.',
      'A system that is simple to apply, from the badge to the T-shirt, with the same symbol, gradient and pattern.',
    ],
  },
  sabores: {
    client: 'Sabores de Curitiba',
    services: 'Visual identity, brand system',
    challenge:
      'Sabores de Curitiba was created to tell the story of the city’s food scene: bars, restaurants, food halls and the people behind them. The challenge was to translate this diversity, with audiences, prices and styles that differ widely from one another, into a single brand, with the presence of an institution rather than a tips account.',
    solution:
      'The logotype grows in waves, giving the design movement and suggesting the synapses triggered by each meal. The varying type sizes symbolize the diversity of the establishments. The icon is a minimalist rendering of petit-pavé, the city’s historic mosaic, which also generates the brand patterns and ties together every application, from the business card to social media.',
    concept:
      'The rising shape of the letters gives the design movement, carrying the idea of synapses awakened by the senses with every meal.',
    results: [
      'The brand gained the presence of an institution and came to be seen as a reference in Curitiba’s food scene, not as just another tips account.',
      'It now puts its name on partnerships such as the podcast Me Passa a Receita, together with the culinary school Centro Europeu.',
      'It reached the City Council: the founder, Vinicius França, is a partner in the Curitiba Gastronomy Week project.',
      'The petit-pavé became a pattern system that identifies the brand even without the logotype.',
    ],
  },
  thalles: {
    client: 'Thalles Consultoria',
    services: 'Visual identity, brand system',
    challenge:
      'Thalles is a financial consultancy that helps companies organize their accounts and plan their growth. The challenge was to represent growth without falling back on the obvious bar chart that every piece of material in the industry uses, and to convey the seriousness a business owner expects from whoever is going to look after their money.',
    solution:
      'Using Gestalt principles, I turned the brand’s initial T into a symbol that forms an arrow pointing to the top. Minimalist and elegant, but with strength and impact. The system is completed by a sober palette and a solid typeface, designed for reports, proposals and presentations.',
    concept: 'Looking at a chart and seeing an arrow pointing to the sky. That is where the brand’s logo came from.',
    results: [
      'A brand that lives up to board meetings and started opening conversations even before the first presentation.',
      'Standardized proposals, reports and presentations, with the same language across every touchpoint.',
      'A symbol simple enough to work on its own, from the social media avatar to the footer of a report.',
    ],
  },
  fense: {
    client: 'Fense Corretora de Seguros',
    services: 'Visual identity, brand system',
    challenge:
      'Fense is an insurance brokerage that wanted to get closer to people, not just to numbers. The challenge was to communicate protection in a market saturated with generic shields, with a brand that would work across very different materials, from the insurance policy to social media.',
    solution:
      'Instead of the whole shield, I worked only with the part of it that forms the F in Fense. A 2D drawing technique that, depending on the colors applied, takes on the appearance of volume. The result is modern, easy to recognize and simple to apply in any format.',
    concept: 'Thinking about the future of those we love. And when we love, we protect. That is where the brand concept came from.',
    results: [
      'A brand that stands out in the industry without giving up the trust that insurance needs to convey.',
      'A symbol that works in a single color, with volume and at small sizes, from the app to the building facade.',
      'Closer, more human communication, with the concept of care guiding campaigns and content.',
    ],
  },
  duo: {
    client: 'Duo Garage',
    services: 'Visual identity, brand system, signage',
    challenge:
      'Duo Garage is a car dealership in Curitiba founded by two brothers. They wanted to stop being seen as a neighborhood shop and start competing for customers with the city’s premium dealerships, without resorting to the industry’s clichés: chrome, speed and aggressiveness.',
    solution:
      'A minimalist black and white identity, supported by gray for added elegance. The circular symbol allows several readings: steering wheel, nut, wheel. And the “E” in Garage is subtly stylized to recall the metal doors of garages. The system runs from the facade to the interior signage, including vehicle posters, stationery and giveaways.',
    concept:
      'Duo stands for the two brothers. The circular symbol evokes several interpretations (steering wheel, nut, wheel), a layer of versatility within a minimalist brand.',
    results: [
      'The store came to be perceived as a premium dealership, with a brand that matches the cars it sells.',
      'Facade, signage and point-of-sale materials sharing the same language, from the parking lot to the office.',
      'A brand that tells the company’s story: the name and the symbol come from the partnership between the two brothers.',
    ],
  },
  'golden-vibes': {
    client: 'Golden Vibes Semijoias',
    services: 'Branding, visual identity, packaging',
    challenge:
      'Golden Vibes makes handmade semi-fine jewelry, piece by piece. The challenge was to position the brand in a segment where almost everyone communicates the same way, with gold, classic serifs and white backgrounds, and to make the value of the handcrafted work clear.',
    solution:
      'A logotype with a fluid, contemporary stroke and ligatures drawn by hand, like the pieces themselves. The palette swaps white for deep green, and the monogram closes into a four-petal shape that works on its own as the brand’s seal, from the packaging pattern to the tag on each piece of jewelry.',
    concept:
      'Swapping white for deep green is what took the brand out of the segment’s commonplace, without giving up elegance.',
    results: [
      'A brand recognizable from afar in a segment where almost all competitors look alike.',
      'Packaging that became part of the shopping experience and started being shared by customers on social media.',
      'An identity that values the handcrafted work and supports a higher price than the segment average.',
    ],
  },
  'four-pink': {
    client: 'Four Pink',
    services: 'Branding, visual identity, packaging',
    challenge:
      'Four Pink is a women’s fashion store that wanted to break away from the commonplace of clothing brands and build an affectionate relationship with its customers. The challenge was to use pink, a color so present in the segment, in a way that was hers alone.',
    solution:
      'I embraced pink fully, in several shades, and created a system with three elements: the heart, which becomes a pattern; a geometric typeface that spreads out in loose compositions; and black, which brings contrast and sophistication. The system extends to shopping bags, tags, cards, badges and products.',
    concept: 'Pink without asking permission: the color everyone uses with caution became the brand’s signature.',
    results: [
      'A brand with a personality of its own, recognized by its color even before its name.',
      'Shopping bags, tags and packaging that turn every purchase into a brand moment.',
      'A flexible system that allows collections and campaigns to vary without losing the identity.',
    ],
  },
  marozi: {
    client: 'Marozi',
    services: 'Visual identity',
    challenge:
      'Marozi is a streetwear brand that was just starting out and needed a mark strong enough to be embroidered on a cap or printed on a T-shirt and still be recognized.',
    solution:
      'A geometric emblem built from overlapping triangles, forming a cut gemstone at its center. The logotype comes in horizontal and badge versions, with the founding date, and a pink-to-blue gradient appears as a finishing detail.',
    concept: 'A cut gemstone: every Marozi piece is designed to be unique, like a street jewel.',
    results: [
      'An emblem that works embroidered, printed or embossed, at any size.',
      'A brand with the look of a collection from its very first launch.',
      'Logo and badge versions that give flexibility for labels, packaging and social media.',
    ],
  },
  bioerde: {
    client: 'Bioerde',
    services: 'Branding, visual identity, tone of voice',
    challenge:
      'Positioning Bioerde as a leader in sustainable innovation in agribusiness, balancing two messages that tend to contradict each other: high technology and environmental responsibility.',
    solution:
      'A visual identity and tone of voice built to convey trust, modernity and commitment to sustainability, with the brand positioned as the farmer’s partner, not a supplier.',
    concept: 'Transforming farming, increasing productivity consciously and promoting a greener future.',
    results: [
      'A brand that talks about technology and sustainability without one message canceling out the other.',
      'A defined tone of voice that guides everything from technical material to social media.',
      'Positioning as the farmer’s partner, present at every touchpoint.',
    ],
  },
  riverside: {
    client: 'Riverside',
    services: 'Visual identity, brand system, applications',
    labels: ['The brand', 'The project'],
    challenge:
      'Riverside is a clothing and gear brand for people who love adventures in nature: a mostly male audience, aged 18 to 45, who camp, hike and hit the road in search of landscapes. Entering a new phase, the company needed an identity with a clear personality, easy to recognize and ready to live on products, packaging and digital.',
    solution:
      'I started from the feeling that unites this audience: the sense of victory when reaching the top of a mountain. The letter R, the name’s initial, carries in its strokes the silhouette of a raised fist, the gesture of celebration. Everything else grows out of the logotype’s shapes: versions, badges and icons that keep the same voice from the embroidered label to the shipping box.',
    chapters: [
      {
        id: 'marca',
        title: 'Brand',
        kicker: 'Logotype, symbol and grid',
        text: 'The logotype was drawn on a grid of straight lines and 45° cuts, which give the letters a rugged, almost stencil-like look, like the markings on field gear. The R on its own becomes the symbol and sums up the concept. The palette starts from the navy blue of night at the campsite and the orange of the campfire, with two supporting neutrals. Russo One sets headlines and campaigns, and Ubuntu handles the text.',
        decisions: [
          {
            title: 'An R that celebrates',
            text: 'The symbol had to work on its own on labels and products. The R carries the raised fist and keeps the concept even without the name beside it.',
          },
          {
            title: 'Gear lettering',
            text: 'Straight lines and 45° cuts make the logotype sturdy and legible whether embroidered, printed or engraved, at any size.',
          },
          {
            title: 'Night and the campfire',
            text: 'Two strong, contrasting colors that alternate as background and accent and are recognizable from afar, on the trail or on the shelf.',
          },
        ],
        shots: [
          { label: 'Logotype on blue', full: true },
          { label: 'Logotype construction grid', full: true },
          { label: 'R symbol' },
          { label: 'The gesture of achievement' },
          { label: 'Color palette', full: true },
          { label: 'Typography', full: true },
          { label: 'Logotype on orange', full: true },
        ],
      },
      {
        id: 'sistema',
        title: 'Visual system',
        kicker: 'Versions, badges and icons',
        text: 'An outdoor brand lives on very different surfaces: fabric, metal, cardboard and screens. That is why the system has a version for each use: the horizontal one, the stacked one with trees and a campfire, and a family of badges with the brand’s phrases, such as Stay Wild and The Adventure Awaits. Tree, wave, mountain and campfire icons complete the set.',
        shots: [
          { label: 'Stay Wild lockup', full: true },
          { label: 'Stacked version' },
          { label: 'RS Co. badge' },
          { label: 'Adventure Awaits badge' },
          { label: 'Hexagonal badge' },
        ],
      },
      {
        id: 'aplicacoes',
        title: 'Applications',
        kicker: 'Apparel, gear and packaging',
        text: 'The identity was designed for where the brand will actually be: T-shirts, beanies, caps, backpacks and bags, the online store’s shipping boxes and even the sticker on the car of whoever hits the road. Each piece uses a different version of the system, always with the same voice.',
        shots: [
          { label: 'T-shirt', full: true },
          { label: 'Beanie' },
          { label: 'Cap' },
          { label: 'Backpack' },
          { label: 'Bag' },
          { label: 'Shipping box', full: true },
          { label: 'Packaging' },
          { label: 'Campsite' },
          { label: 'Car sticker', full: true },
        ],
      },
    ],
    concept: 'The letter R carries in its strokes the silhouette of a fist. The gesture we make when we celebrate an achievement.',
    results: [
      'An adventurous, strong and rugged brand, in tune with the spirit of those who live outdoors.',
      'An entire visual system generated from the logotype itself, consistent from the embroidery to the packaging.',
      'A symbol strong enough to be used on its own on products and gear.',
    ],
  },
};
