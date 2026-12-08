import type { Stylist, StylistSlug } from '../types/domain';

export const STYLISTS: Stylist[] = [
  {
    slug: 'adaeze-nwosu',
    name: 'Adaeze Nwosu',
    firstName: 'Adaeze',
    role: 'Wig & Styling Lead',
    specialty: 'Wig installs, silk press & bridal styling',
    experience: '9 years',
    shortIntro:
      'Nine years perfecting flat wig installs, glossy silk presses, and wedding-ready hair that lasts all day.',
    fullBio:
      'Adaeze has spent nine years helping women look put together for boardroom Mondays, Friday dinners, and Saturday weddings. Clients love her gentle hands with lace frontals, smooth silk presses, and custom wigs, plus the simple five-minute wrap routine she shares before you leave.',
    portrait: '/images/stylists/priya-shah.webp',
    portraitAlt: 'Adaeze Nwosu, wig and styling lead at HAIRSENSE',
    recentWork: [
      {
        image: '/images/work/priya-1.webp',
        alt: 'Sleek dark hair styled in soft layers with natural movement',
        caption: 'Sleek silk press & soft layers',
      },
      {
        image: '/images/work/priya-2.webp',
        alt: 'Warm chestnut blowout with soft curtain bangs',
        caption: 'Custom wig revamp & blowout',
      },
      {
        image: '/images/work/priya-3.webp',
        alt: 'Neat layered chin-length style finished smoothly',
        caption: 'Smooth layered finish',
      },
    ],
    branches: ['lagos', 'abuja'],
    instagramHandle: '@adaeze.hairsense',
    instagramUrl: 'https://www.instagram.com/',
  },
  {
    slug: 'chukwudi-obi',
    name: 'Chukwudi Obi',
    firstName: 'Chukwudi',
    role: 'Natural Hair & Loc Specialist',
    specialty: 'Natural curls, locs & textured crops',
    experience: '7 years',
    shortIntro:
      'Known for gentle scalp care, clean loc retwists, and natural cuts that keep your curls bouncy.',
    fullBio:
      'Chukwudi works gently with natural curls, coils, and locs so your hair keeps its fullness and health. Whether you are starting your natural hair journey, maintaining neat locs, or growing out a fade for work or campus, he gives you a style that is easy to care for every morning.',
    portrait: '/images/stylists/jonah-kim.webp',
    portraitAlt: 'Chukwudi Obi, natural hair and loc specialist at HAIRSENSE',
    recentWork: [
      {
        image: '/images/work/jonah-1.webp',
        alt: 'Neat short textured crop with a clean low taper',
        caption: 'Textured crop & clean taper',
      },
      {
        image: '/images/work/jonah-2.webp',
        alt: 'Defined natural curls on top with sharp sides',
        caption: 'Defined curls & low taper',
      },
      {
        image: '/images/work/jonah-3.webp',
        alt: 'Short curly natural cut shaped softly around the face',
        caption: 'Natural curl reshape',
      },
    ],
    branches: ['lagos', 'ilorin'],
    instagramHandle: '@chukwudi.hairsense',
    instagramUrl: 'https://www.instagram.com/',
  },
  {
    slug: 'folake-adeyemi',
    name: 'Folake Adeyemi',
    firstName: 'Folake',
    role: 'Colour & Treatment Specialist',
    specialty: 'Balayage colour, keratin & hair repair',
    experience: '11 years',
    shortIntro:
      'Mixes custom colour by eye and restores dry or heat-stressed hair with keratin and hair botox.',
    fullBio:
      'Folake leads our colour and treatment bar. From warm honey balayage to deep keratin smoothing and hair botox repair, she tests every formula first so your colour flatters your skin tone and stays shiny through humid Lagos afternoons and dry harmattan weeks.',
    portrait: '/images/stylists/ava-laurent.webp',
    portraitAlt: 'Folake Adeyemi, colour and treatment specialist at HAIRSENSE',
    recentWork: [
      {
        image: '/images/work/ava-1.webp',
        alt: 'Long wavy hair with warm honey and caramel balayage colour',
        caption: 'Honey & caramel balayage',
      },
      {
        image: '/images/work/ava-2.webp',
        alt: 'Shoulder-length hair glowing in rich glossy copper colour',
        caption: 'Glossy copper colour blend',
      },
      {
        image: '/images/work/ava-3.webp',
        alt: 'Styled men hair with subtle ash brown highlights',
        caption: 'Subtle ash brown highlights',
      },
    ],
    branches: ['lagos', 'abuja'],
    instagramHandle: '@folake.hairsense',
    instagramUrl: 'https://www.instagram.com/',
  },
  {
    slug: 'tobi-ogunleye',
    name: 'Tobi Ogunleye',
    firstName: 'Tobi',
    role: 'Senior Barber',
    specialty: 'Signature fades, beards & hot towel shaves',
    experience: '12 years',
    shortIntro:
      'Twelve years behind the chair delivering sharp fades, neat beards, and clean kids cuts.',
    fullBio:
      'Tobi has spent twelve years perfecting sharp skin fades, crisp line-ups, and clean beard sculpting for executives, students, groomsmen, and young boys alike. Sit in his chair for a soothing hot towel finish and a haircut that still looks neat two weeks later.',
    portrait: '/images/stylists/marcus-reid.webp',
    portraitAlt: 'Tobi Ogunleye, senior barber at HAIRSENSE',
    recentWork: [
      {
        image: '/images/work/marcus-1.webp',
        alt: 'Mid skin fade paired with a sharply shaped short beard',
        caption: 'Signature fade & sculpted beard',
      },
      {
        image: '/images/work/marcus-2.webp',
        alt: 'Neat high top with a smooth skin fade and sharp hairline',
        caption: 'Clean high top & crisp line-up',
      },
      {
        image: '/images/work/marcus-3.webp',
        alt: 'Short stylish pixie cut paired with a clean faded undercut',
        caption: 'Pixie cut with clean undercut',
      },
    ],
    branches: ['lagos', 'abuja', 'ilorin'],
    instagramHandle: '@tobi.hairsense',
    instagramUrl: 'https://www.instagram.com/',
  },
];

export function getStylistBySlug(slug: string | undefined): Stylist | undefined {
  if (!slug) return undefined;
  return STYLISTS.find((stylist) => stylist.slug === slug);
}

export function isStylistSlug(value: string): value is StylistSlug {
  return STYLISTS.some((stylist) => stylist.slug === value);
}
