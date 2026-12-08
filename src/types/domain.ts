export type BranchId = 'lagos' | 'abuja' | 'ilorin';

export type StylistSlug =
  | 'adaeze-nwosu'
  | 'chukwudi-obi'
  | 'folake-adeyemi'
  | 'tobi-ogunleye';

export type ServiceCategoryId =
  | 'braids'
  | 'wigs'
  | 'treatments'
  | 'grooming'
  | 'nails-spa';

export type ButtonVariant = 'primary' | 'indigo' | 'light' | 'glass' | 'outline';

export type SectionChipTone = 'on-light' | 'on-dark' | 'on-photo';

export interface Branch {
  id: BranchId;
  city: string;
  label: string;
  district: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string;
  email: string;
  mapUrl: string;
  isFlagship: boolean;
}

export interface NavItem {
  label: string;
  to: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  detail: string;
  priceNaira: number;
  priceLabel: string;
  duration: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  title: string;
  tags: string[];
  intro: string;
  image: string;
  imageAlt: string;
  items: ServiceItem[];
}

export interface AddOnItem {
  id: string;
  name: string;
  detail: string;
  priceNaira: number;
  priceLabel: string;
  duration: string;
}

export interface WorkGalleryItem {
  image: string;
  alt: string;
  caption: string;
}

export interface Stylist {
  slug: StylistSlug;
  name: string;
  firstName: string;
  role: string;
  specialty: string;
  experience: string;
  shortIntro: string;
  fullBio: string;
  portrait: string;
  portraitAlt: string;
  recentWork: [WorkGalleryItem, WorkGalleryItem, WorkGalleryItem];
  branches: BranchId[];
  instagramHandle: string;
  instagramUrl: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
}

export interface ExpandingPanelItem {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  serviceId: string;
}

export interface ReasonCardItem {
  id: string;
  counter: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
}

export interface TransformationCase {
  id: string;
  tabLabel: string;
  headline: string;
  description: string;
  serviceName: string;
  serviceId: string;
  duration: string;
  stylistLabel: string;
  stylistSlug: StylistSlug;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export interface VisitStep {
  id: string;
  stepLabel: string;
  title: string;
  description: string;
  duration: string;
  image: string;
  imageAlt: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  author: string;
  serviceLabel: string;
  image: string;
  imageAlt: string;
}

export interface ReviewTickerItem {
  quote: string;
  author: string;
}

export interface LookbookItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PromiseItem {
  index: string;
  title: string;
  description: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface BookingRequest {
  name: string;
  phone: string;
  branchId: BranchId;
  preferredDate: string;
  serviceId: string;
  stylistSlug: StylistSlug | '';
  notes: string;
}

export type BookingFieldErrors = Partial<
  Record<'name' | 'phone' | 'branchId' | 'preferredDate' | 'serviceId', string>
>;

export interface BookingConfirmation {
  referenceCode: string;
  submittedAt: string;
  request: BookingRequest;
  branchCity: string;
  branchAddress: string;
  serviceLabel: string;
  stylistLabel: string;
}
