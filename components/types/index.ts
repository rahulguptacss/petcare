import rawData from "../data/data.json";

export interface PageBlock {
  key: string;
  component: string;
}

export interface HeroData {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  features: { label: string; icon: string }[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  form: {
    title: string;
    subtitle: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    emailPlaceholder: string;
    servicePlaceholder: string;
    services: string[];
    cityPlaceholder: string;
    cities: string[];
    submitLabel: string;
  };
  breadcrumb: {
    homeLabel: string;
    currentLabel: string;
  };
}

export interface AboutData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  imageAlt: string;
  insetImage: string;
  insetImageAlt: string;
  highlights: { title: string; icon: string }[];
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
}

export interface ServicesData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  items: ServiceItem[];
}

export interface WhyChooseData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  features: { title: string; description: string }[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface TestimonialsData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  items: TestimonialItem[];
}

export interface GalleryData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  images: { src: string; alt: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface PackageItem {
  name: string;
  subtitle: string;
  price: string;
  period: string;
  popular?: boolean;
  popularLabel?: string;
  features: string[];
  ctaLabel: string;
}

export interface PackagesData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  items: PackageItem[];
}

export interface LocationsData {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  cities: string[];
}

export interface SiteData {
  pages: {
    home: {
      metadata: {
        title: string;
        description: string;
      };
      components: PageBlock[];
    };
  };
  sections: {
    hero: HeroData;
    about: AboutData;
    services: ServicesData;
    whyChoose: WhyChooseData;
    testimonials: TestimonialsData;
    gallery: GalleryData;
    faq: FaqData;
    packages: PackagesData;
    locations: LocationsData;
  };
}

const data = rawData as SiteData;

export const pages = data.pages;
export const sections = data.sections;
