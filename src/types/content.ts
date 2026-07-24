/* ==========================================================================
   Liberty Home Construction — Content Types
   Shared type definitions for all content models
   ========================================================================== */

export interface Service {
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  icon: string;
  heroImage: string;
  heroVideo?: string;
  subtypes: ServiceSubtype[];
  faqs: FAQ[];
  benefits: string[];
}

export interface ServiceSubtype {
  title: string;
  description: string;
  image: string;
  bullets: string[];
}

export interface Project {
  title: string;
  slug: string;
  service: string;
  year: number;
  city: string;
  description: string;
  gallery: string[];
  beforeAfter?: {
    before: string;
    after: string;
  }[];
  testimonial?: Testimonial;
  featured: boolean;
  materials?: string[];
  duration?: string;
}

export interface Testimonial {
  name: string;
  city: string;
  text: string;
  rating: number;
  avatar?: string;
  platform?: "google" | "yelp" | "bbb" | "direct";
  date?: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: BlogCategory;
  author: Author;
  publishedAt: string;
  readingTime: number;
  tags: string[];
  featured: boolean;
}

export type BlogCategory =
  | "maintenance"
  | "materials"
  | "storm-damage"
  | "tips"
  | "news";

export interface Author {
  name: string;
  role: string;
  avatar?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  bio?: string;
}

export interface CompanyMilestone {
  year: number;
  title: string;
  description: string;
}
