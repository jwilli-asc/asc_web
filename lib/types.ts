export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Program {
  id: string;
  name: string;
  description: string;
  icon: string;
  href: string;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  images: string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface ContactInfo {
  address: string;
  addressUrl: string;
  phone: string;
  email: string;
}

export interface TeamMember {
  name: string;
  role: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
}

export interface ProgramPageContent {
  id: string;
  name: string;
  href: string;
  aboutText: string[];
  experienceHeading: string;
  experienceItems: string[];
  whyText: string;
  extraCta?: { label: string; href: string }[];
}

export interface FacilityDetail {
  id: string;
  name: string;
  description: string[];
}
