import type {
  ClientReview,
  ExpandingPanelItem,
  FaqItem,
  HeroSlide,
  LookbookItem,
  ReasonCardItem,
  ReviewTickerItem,
  TransformationCase,
  VisitStep,
} from '../types/domain';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/images/hero/slide-1.webp',
    alt: 'Barber giving a client a clean skin fade inside our bright salon',
  },
  {
    id: 'slide-2',
    image: '/images/hero/slide-2.webp',
    alt: 'Stylist finishing sleek, shiny hair at a backlit salon mirror',
  },
  {
    id: 'slide-3',
    image: '/images/hero/slide-3.webp',
    alt: 'Open unisex salon floor ready for braids, wig installs, fades, and beauty care',
  },
];

export const HERO_FEATURE_CARD = {
  eyebrow: 'Most booked this week',
  title: 'Signature Haircut',
  meta: '40 min, ₦5,000',
  image: '/images/hero/featured.webp',
  imageAlt: 'Client smiling with a fresh signature haircut and neat beard line-up',
  serviceId: 'signature-haircut',
};

export const SERVICE_TICKER_ITEMS: string[] = [
  'Knotless Braids',
  'Wig Installation',
  'Signature Haircuts',
  'Silk Press',
  'Bridal Makeup',
  'Soft Locs',
  'Beard Sculpting',
  'Spa Pedicures',
];

export const STUDIO_STATEMENT = {
  text: 'Knotless braids and melted wigs, sharp fades and bridal glam. One clean unisex salon where everybody leaves looking sharp.',
  highlights: ['One', 'clean', 'unisex', 'sharp.'],
  copy: 'Across Lagos, Abuja, and Ilorin, our floor is open to working professionals, students, corpers, brides, mums, dads, and December returnees. We sit down with you at the mirror and agree on the style and exact Naira price before we start.',
};

export const EXPANDING_PANELS: ExpandingPanelItem[] = [
  {
    id: 'signature-haircut',
    index: '01',
    title: 'Signature Haircut',
    caption: 'Sharp fades and crisp line-ups that stay neat all week.',
    image: '/images/panels/skin-fade.webp',
    imageAlt: 'Barber finishing a crisp signature haircut on a smiling client',
    serviceId: 'signature-haircut',
  },
  {
    id: 'silk-press',
    index: '02',
    title: 'Natural Hair & Silk Press',
    caption: 'Healthy moisture, soft curls, and smooth presses without heat damage.',
    image: '/images/panels/curls.webp',
    imageAlt: 'Stylist caring for healthy, defined natural curls in the salon',
    serviceId: 'silk-press',
  },
  {
    id: 'balayage-colour',
    index: '03',
    title: 'Balayage Colour',
    caption: 'Warm, hand-painted shades mixed to flatter every skin tone.',
    image: '/images/panels/balayage.webp',
    imageAlt: 'Long wavy hair styled with soft honey balayage colour',
    serviceId: 'balayage-colour',
  },
  {
    id: 'beard-sculpting',
    index: '04',
    title: 'Beard Sculpting',
    caption: 'Clean beard shaping, hot towels, and soothing beard oil.',
    image: '/images/panels/beard.webp',
    imageAlt: 'Client enjoying a neat beard sculpt and hot towel treatment',
    serviceId: 'beard-sculpting',
  },
  {
    id: 'wig-installation',
    index: '05',
    title: 'Wig Installation',
    caption: 'Flat, secure installs and revamps with a natural hairline.',
    image: '/images/panels/long-layers.webp',
    imageAlt: 'Client wearing a sleek, natural-looking wig install',
    serviceId: 'wig-installation',
  },
];

export const WHY_HAIRSENSE_CARDS: ReasonCardItem[] = [
  {
    id: 'consultation-first',
    counter: '01 / 04',
    title: 'Honest talk before we touch your hair',
    description:
      'Every visit starts with ten calm minutes at the mirror. We check your hair, hear what you want, and confirm your exact Naira price upfront so there are no awkward surprises at payment.',
    tags: ['Clear Naira prices', 'No hidden extras', 'Real consultation'],
    image: '/images/reasons/consultation.webp',
    imageAlt: 'Stylist checking a client hair texture during a friendly salon consultation',
  },
  {
    id: 'every-hair-type',
    counter: '02 / 04',
    title: 'Gentle hands for every Nigerian hair type',
    description:
      '4C coils, locs, relaxed hair, lace frontals, thick beards, and children cuts. Whether you have an 8 am Monday meeting, Saturday owambe, NYSC passing-out parade, or a wedding shoot, you are in safe hands.',
    tags: ['Braids & Wigs', 'Men’s Grooming', 'Nails & Bridal'],
    image: '/images/reasons/every-hair.webp',
    imageAlt: 'Barber and hair stylist working side by side on our open unisex floor',
  },
  {
    id: 'products-we-trust',
    counter: '03 / 04',
    title: 'Spotless tools and real salon hygiene',
    description:
      'We sterilise every clipper blade, comb, brush, and pedicure basin after every single client. Fresh towels, gentle shampoos, and edge-safe products keep your scalp comfortable and healthy.',
    tags: ['Sterilised tools', 'Fresh towels', 'Edge-safe products'],
    image: '/images/reasons/products.webp',
    imageAlt: 'Clean hair care bottles, brushes, and combs arranged neatly on a bright shelf',
  },
  {
    id: 'calm-open-studio',
    counter: '04 / 04',
    title: 'Cool AC in-salon, or we come to you',
    description:
      'Walk into steady air conditioning, sweet playlists, chilled water, and appointments that respect your time. Tight schedule or prepping a bridal train? Ask our desk about home service in Lagos, Abuja, and Ilorin.',
    tags: ['Steady AC & Wi-Fi', 'Home service', 'Walk-ins welcome'],
    image: '/images/reasons/open-studio.webp',
    imageAlt: 'Client relaxing with a warm drink while her hair is styled in a bright salon',
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'case-1',
    tabLabel: 'Sharp fade & beard',
    headline: 'Fresh out of the chair',
    description:
      'A clean low skin fade paired with sharp beard sculpting and a soothing hot towel wrap. Neat enough for the office on Monday and sharp enough for Friday night.',
    serviceName: 'Signature Haircut & Beard Sculpting',
    serviceId: 'signature-haircut',
    duration: '65 min',
    stylistLabel: 'Tobi, Senior Barber',
    stylistSlug: 'tobi-ogunleye',
    beforeImage: '/images/transformations/case-1-before.webp',
    beforeAlt: 'Client hair and beard before a signature haircut and beard sculpt',
    afterImage: '/images/transformations/case-1-after.webp',
    afterAlt: 'Client after a crisp low fade and shaped beard line-up',
  },
  {
    id: 'case-2',
    tabLabel: 'Honey balayage glow',
    headline: 'Warm colour that lasts',
    description:
      'Hand-painted honey and caramel shades lifted gently with deep conditioning, leaving natural shine that still looks soft and fresh weeks later.',
    serviceName: 'Balayage Colour',
    serviceId: 'balayage-colour',
    duration: '3 hrs',
    stylistLabel: 'Folake, Colour & Treatment Lead',
    stylistSlug: 'folake-adeyemi',
    beforeImage: '/images/transformations/case-2-before.webp',
    beforeAlt: 'Client hair before a warm honey balayage colour session',
    afterImage: '/images/transformations/case-2-after.webp',
    afterAlt: 'Client hair glowing with hand-painted honey balayage waves',
  },
  {
    id: 'case-3',
    tabLabel: 'Natural hair refresh',
    headline: 'Soft bounce, healthy scalp',
    description:
      'A soothing scalp detox paired with deep moisture care and careful shaping so dry, heavy curls bounce back light, soft, and easy to manage at home.',
    serviceName: 'Scalp Detox & Natural Styling',
    serviceId: 'scalp-detox',
    duration: '75 min',
    stylistLabel: 'Chukwudi, Natural Hair & Loc Specialist',
    stylistSlug: 'chukwudi-obi',
    beforeImage: '/images/transformations/case-3-before.webp',
    beforeAlt: 'Client natural curls before scalp detox and shaping',
    afterImage: '/images/transformations/case-3-after.webp',
    afterAlt: 'Client smiling with soft, bouncy natural curls after salon care',
  },
];

export const VISIT_STEPS: VisitStep[] = [
  {
    id: 'step-book',
    stepLabel: 'Step 01',
    title: 'Book',
    description:
      'Pick Lagos, Abuja, or Ilorin, choose your service, and send your preferred day. Our front desk confirms your slot within the hour.',
    duration: '2 minutes',
    image: '/images/visit/step-1-book.webp',
    imageAlt: 'Client booking a salon slot on a phone at the reception desk',
  },
  {
    id: 'step-consult',
    stepLabel: 'Step 02',
    title: 'Agree on the look',
    description:
      'Sit at the mirror for ten easy minutes so we agree on your style, chair time, and exact Naira bill before anything starts.',
    duration: '10 minutes',
    image: '/images/visit/step-2-consult.webp',
    imageAlt: 'Stylist and client chatting at the mirror to agree on the style',
  },
  {
    id: 'step-create',
    stepLabel: 'Step 03',
    title: 'Sit back and relax',
    description:
      'Unwind in cool AC with chilled water, tea, or coffee while our braiders, wig specialists, barbers, or nail techs handle the rest.',
    duration: '40 to 180 minutes',
    image: '/images/visit/step-3-create.webp',
    imageAlt: 'Barber working carefully on a client haircut in front of bright mirrors',
  },
  {
    id: 'step-care',
    stepLabel: 'Step 04',
    title: 'Step out glowing',
    description:
      'Check every angle in the mirror, pick up simple maintenance tips for home, and walk out ready for your week or weekend party.',
    duration: '5 minutes',
    image: '/images/visit/step-4-care.webp',
    imageAlt: 'Stylist sharing simple home hair-care tips at reception',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'daniel',
    quote:
      'I jumped from barber to barber in Lekki until I met Tobi. He checked my hairline first, kept every clipper spotless, and my fade still looked clean two weeks later.',
    author: 'Daniel Okafor',
    serviceLabel: 'Signature Haircut · Lekki, Lagos',
    image: '/images/reviews/daniel-okafor.webp',
    imageAlt: 'Daniel Okafor smiling after a sharp signature haircut',
  },
  {
    id: 'sofia',
    quote:
      'Landed in Abuja for December weddings and needed a quick wig install plus honey balayage. Folake got the shade right on the first try, the lace sat flat, and nobody rushed my chair.',
    author: 'Chidinma Eze',
    serviceLabel: 'Wig Install & Balayage · Wuse II, Abuja',
    image: '/images/reviews/sofia-russo.webp',
    imageAlt: 'Chidinma Eze smiling with soft honey balayage waves',
  },
  {
    id: 'kwame',
    quote:
      'I bring my seven-year-old son here every other Saturday. Clean tools, zero tears, sweet staff, and we both leave sharp enough for Sunday service and family photos.',
    author: 'Tunde Balogun',
    serviceLabel: "Men's Grooming & Kids Cut · Lekki, Lagos",
    image: '/images/reviews/kwame-asante.webp',
    imageAlt: 'Tunde Balogun and his son smiling with fresh weekend haircuts',
  },
  {
    id: 'leah',
    quote:
      'My natural hair usually shrinks back after two days, but Chukwudi started with a proper scalp detox and deep steam. Soft, light, zero burnt smell, and easy to maintain at home.',
    author: 'Zainab Abdullahi',
    serviceLabel: 'Silk Press & Scalp Detox · GRA, Ilorin',
    image: '/images/reviews/leah-martin.webp',
    imageAlt: 'Zainab Abdullahi showing off healthy, defined natural hair',
  },
];

export const REVIEW_TICKER_ITEMS: ReviewTickerItem[] = [
  { quote: 'Cleanest fade in Lekki', author: 'Daniel O.' },
  { quote: 'Knotless braids with zero tension', author: 'Amaka C.' },
  { quote: 'My old wig looks brand new', author: 'Chidinma E.' },
  { quote: 'Kids cut with zero tears', author: 'Tunde B.' },
  { quote: 'Best December glow-up in Abuja', author: 'Seyi A.' },
  { quote: 'Spotless tools and warm staff', author: 'Zainab A.' },
  { quote: 'Bridal glam lasted till midnight', author: 'Ngozi M.' },
];

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  { id: 'look-01', image: '/images/lookbook/look-01.webp', alt: 'Short textured crop with a neat low fade', caption: 'Textured crop & low fade' },
  { id: 'look-02', image: '/images/lookbook/look-02.webp', alt: 'Long soft waves with warm balayage colour', caption: 'Warm balayage waves' },
  { id: 'look-03', image: '/images/lookbook/look-03.webp', alt: 'Sharp skin fade with a clean line-up', caption: 'Signature fade & line-up' },
  { id: 'look-04', image: '/images/lookbook/look-04.webp', alt: 'Sleek glossy bob wig styled smoothly', caption: 'Sleek bob wig install' },
  { id: 'look-05', image: '/images/lookbook/look-05.webp', alt: 'Neat sculpted beard with a smooth side taper', caption: 'Beard sculpt & taper' },
  { id: 'look-06', image: '/images/lookbook/look-06.webp', alt: 'Soft hydrated natural curls after scalp care', caption: 'Hydrated natural curls' },
  { id: 'look-07', image: '/images/lookbook/look-07.webp', alt: 'Short pixie cut styled for easy daily wear', caption: 'Chic short pixie' },
  { id: 'look-08', image: '/images/lookbook/look-08.webp', alt: 'Classic gentleman cut with natural grey blending', caption: 'Classic cut & grey blend' },
  { id: 'look-09', image: '/images/lookbook/look-09.webp', alt: 'Smooth silky straight hair after a silk press', caption: 'Smooth silk press' },
  { id: 'look-10', image: '/images/lookbook/look-10.webp', alt: 'Neat school-ready kids haircut with a clean part', caption: 'Clean kids haircut' },
  { id: 'look-11', image: '/images/lookbook/look-11.webp', alt: 'Rich copper colour melt on shoulder-length hair', caption: 'Rich copper colour blend' },
  { id: 'look-12', image: '/images/lookbook/look-12.webp', alt: 'Clean high fade with styled volume on top', caption: 'High fade & styled top' },
  { id: 'look-13', image: '/images/lookbook/look-13.webp', alt: 'Soft layered hair styled with face-framing bangs', caption: 'Layered blowout & bangs' },
  { id: 'look-14', image: '/images/lookbook/look-14.webp', alt: 'Neat protective braids ready for a weekend party', caption: 'Owambe-ready braids' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-gender',
    question: 'Do you cater to both men and women?',
    answer:
      'Yes, 100%. We are a full unisex salon. Women, men, and children all share one calm, welcoming space with clear Naira pricing set strictly by the service you pick.',
  },
  {
    id: 'faq-book',
    question: 'How do I book a chair or ask for home service?',
    answer:
      'Fill out the booking form below, pick your branch in Lagos, Abuja, or Ilorin, and choose your service. Need a stylist or makeup artist at your home or hotel? Mention it in the notes box and our desk will confirm within the hour.',
  },
  {
    id: 'faq-walkins',
    question: 'Can I walk in without an appointment?',
    answer:
      'Yes, walk-ins are welcome Tuesday to Sunday whenever a chair is free. For Fridays, Saturdays, December bookings, braids, or bridal glam, booking ahead saves you waiting time.',
  },
  {
    id: 'faq-groups',
    question: 'Do you handle bridal trains, aso-ebi groups, and corporate teams?',
    answer:
      'Yes. We style brides, groomsmen, aso-ebi guests, content shoots, and corporate teams for banks, schools, hotels, and church events. Reach out early so we can reserve enough chairs or send a mobile team.',
  },
  {
    id: 'faq-hygiene',
    question: 'How do you keep your tools and stations clean?',
    answer:
      'Every clipper, razor holder, comb, brush, and pedicure basin is cleaned and sterilised between clients, and we use fresh towels for every person. Your scalp and skin safety always come first.',
  },
  {
    id: 'faq-cancellation',
    question: 'What if my plans change and I need to reschedule?',
    answer:
      'Life happens, especially with Lagos or Abuja traffic. Just call or message your branch at least 24 hours ahead (or as soon as you know) so we can move your slot smoothly with no stress.',
  },
];
