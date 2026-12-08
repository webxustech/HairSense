import type { LegalSection, PromiseItem } from '../types/domain';

export const ABOUT_DATA = {
  heroImage: '/images/pages/about-hero.webp',
  heroAlt: 'Clients and stylists chatting warmly on our bright unisex salon floor',
  storyStatement:
    'It started with one simple goal: build a clean Nigerian unisex salon where everybody gets great hair, fair Naira prices, and warm respect.',
  storyHighlights: ['clean', 'Nigerian', 'fair', 'respect.'],
  founderImage: '/images/pages/about-founder.webp',
  founderAlt: 'Bimpe Adesanya, founder of HAIRSENSE Unisex Salon',
  founderName: 'Bimpe Adesanya, Founder',
  founderQuote:
    'We built the salon we always wished existed: spotless tools, honest prices, cool AC, and stylists who truly listen.',
  paragraphs: [
    'HAIRSENSE started after years of watching friends juggle three different spots in one weekend: one place for braids or wig installs, another for a sharp fade, and a third for nails or facials. Even worse, long waiting times, hidden charges, and rough handling made salon days stressful.',
    'Today our doors are open across Lagos, Abuja, and Ilorin with braiders, wig specialists, barbers, colourists, makeup artists, and nail techs sharing one bright floor. Whether you are preparing for work, a job interview, NYSC POP, a Saturday owambe, or Detty December, you get clean work, upfront Naira prices, and friendly service from start to finish.',
  ],
  promises: [
    {
      index: '01',
      title: 'Upfront Naira pricing',
      description:
        'You see our menu clearly before you sit down, and your stylist confirms the exact total at consultation. No last-minute billing surprises.',
    },
    {
      index: '02',
      title: 'Clean tools, every single time',
      description:
        'Clippers, combs, brushes, and pedicure bowls are cleaned and sterilised after every client, with fresh towels waiting at every chair.',
    },
    {
      index: '03',
      title: 'Gentle on your hair and edges',
      description:
        'From tension-free knotless braids and flat wig installs to scalp detox and sharp fades, we care for your natural hair underneath.',
    },
    {
      index: '04',
      title: 'Warm service that respects your time',
      description:
        'Booked slots start on time in cool AC, with chilled drinks and honest home-care advice instead of pushy sales talk.',
    },
  ] satisfies PromiseItem[],
  studioGallery: [
    {
      image: '/images/pages/about-studio-1.webp',
      alt: 'Clean barber and styling chairs facing bright backlit mirrors',
      caption: 'The grooming & styling floor',
    },
    {
      image: '/images/pages/about-studio-2.webp',
      alt: 'Colour mixing station with clean bowls, brushes, and fresh foils',
      caption: 'The colour & treatment bar',
    },
    {
      image: '/images/pages/about-studio-3.webp',
      alt: 'Quiet wash lounge with comfortable basins and fresh rolled towels',
      caption: 'The relaxing wash lounge',
    },
    {
      image: '/images/pages/about-studio-4.webp',
      alt: 'Quality hair care bottles and scalp oils arranged neatly on oak shelves',
      caption: 'Scalp-friendly salon care',
    },
    {
      image: '/images/pages/about-studio-5.webp',
      alt: 'Bright reception lounge with comfortable seating and warm lighting',
      caption: 'Reception & refreshment lounge',
    },
  ],
};

export const PAGE_HERO_IMAGES = {
  services: {
    image: '/images/pages/services-hero.webp',
    alt: 'Clean salon tools arranged neatly for braids, wig installs, haircuts, and treatments',
  },
  stylists: {
    image: '/images/pages/stylists-hero.webp',
    alt: 'The HAIRSENSE team smiling together on the salon floor in front of backlit mirrors',
  },
  contact: {
    image: '/images/pages/contact-hero.webp',
    alt: 'A clean salon chair facing a bright arched mirror ready for your appointment',
  },
  notFound: {
    image: '/images/pages/not-found-hero.webp',
    alt: 'An empty salon chair waiting under soft evening lights',
  },
};

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'info-we-collect',
    heading: '1. Information we collect',
    paragraphs: [
      'When you book a chair or contact HAIRSENSE in Lagos, Abuja, or Ilorin, we only ask for the details needed to prepare for your visit: your name, phone number, preferred branch, service, preferred date, and any hair notes you choose to share.',
      'This website preview keeps your booking inputs in temporary page memory only and does not send or save personal details to any outside server.',
    ],
  },
  {
    id: 'how-we-use-it',
    heading: '2. How we use your details',
    paragraphs: [
      'Our front desk uses your contact details only to confirm your slot, coordinate home service if requested, and check in about your appointment.',
      'We never sell, rent, or share client phone numbers or personal details with third-party marketers.',
    ],
  },
  {
    id: 'cookies-analytics',
    heading: '3. Cookies and tracking',
    paragraphs: [
      'This HAIRSENSE website does not run advertising trackers, marketing pixels, or intrusive tracking cookies.',
    ],
  },
  {
    id: 'sharing-info',
    heading: '4. Who sees your booking',
    paragraphs: [
      'Your appointment details are only seen by the front-desk coordinator and the stylist, braider, barber, or beauty specialist assigned to your visit at your chosen branch.',
    ],
  },
  {
    id: 'retention',
    heading: '5. How long we keep your details',
    paragraphs: [
      'In this preview site, anything you type into the booking form clears automatically as soon as you reset the form or close your browser tab.',
    ],
  },
  {
    id: 'your-rights',
    heading: '6. Your rights under Nigerian law',
    paragraphs: [
      'Under the Nigeria Data Protection Act (NDPA), you can ask to see, update, or delete any personal details held by our Lagos, Abuja, or Ilorin branches at any time.',
    ],
  },
  {
    id: 'contact-privacy',
    heading: '7. Questions about privacy',
    paragraphs: [
      'If you have any privacy questions, email hello@hairsense.ng or speak directly with the salon manager at your preferred branch.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'bookings',
    heading: '1. Appointments and confirmations',
    paragraphs: [
      'Booking requests sent on our website are confirmed by our salon desk within one working hour (Tuesday to Sunday, 9 am to 8 pm WAT).',
    ],
  },
  {
    id: 'cancellations',
    heading: '2. Rescheduling and late arrivals',
    paragraphs: [
      'Please give us at least 24 hours notice if you need to cancel or move your slot. If traffic delays you by more than 15 minutes, call the desk early so we can adjust smoothly without rushing the next client.',
    ],
  },
  {
    id: 'prices-payment',
    heading: '3. Naira prices and payment',
    paragraphs: [
      'All prices are listed clearly in Nigerian Naira (₦) by service. Your stylist confirms your exact total during consultation before work begins, so you always know what you are paying.',
    ],
  },
  {
    id: 'patch-tests',
    heading: '4. Colour and treatment safety checks',
    paragraphs: [
      'For first-time colour, relaxer, or keratin clients, we may carry out a quick strand or skin check beforehand to protect your scalp and hair health.',
    ],
  },
  {
    id: 'not-happy',
    heading: '5. If something does not feel right',
    paragraphs: [
      'We want you genuinely happy with your hair or nails. If anything settles differently than agreed, reach out to your branch within 7 days and we will gladly fix it at no extra charge.',
    ],
  },
  {
    id: 'gift-cards',
    heading: '6. Gift vouchers and group bookings',
    paragraphs: [
      'HAIRSENSE gift vouchers can be used across our Lagos, Abuja, and Ilorin studios within 12 months of purchase. Bridal trains and corporate group bookings should be confirmed at least 7 days ahead.',
    ],
  },
  {
    id: 'website-content',
    heading: '7. Website content',
    paragraphs: [
      'All brand logos, photos, and text on this website belong to HAIRSENSE Unisex Salon and should not be copied or reused without permission.',
    ],
  },
  {
    id: 'changes',
    heading: '8. Updates to these terms',
    paragraphs: [
      'We update these terms whenever our studio hours, locations, or policies change. The latest update date is always shown at the top of this page.',
    ],
  },
  {
    id: 'contact-terms',
    heading: '9. Reach out to us',
    paragraphs: [
      'Need help with a booking, bridal package, or home service? Email hello@hairsense.ng or visit our Contact page.',
    ],
  },
];
