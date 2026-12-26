import { imagery } from "../../app/content";

export const contentSections = {
  projects: { collection: "projects", title: "Projects" },
  categories: { collection: "projectCategories", title: "Categories" },
  services: { collection: "services", title: "Services" },
  testimonials: { collection: "testimonials", title: "Testimonials" },
  settings: { collection: "businessSettings", title: "Business settings" },
} as const;

export type ContentSection = keyof typeof contentSections;
export function isContentSection(value: string): value is ContentSection {
  return Object.hasOwn(contentSections, value);
}

export type ImageReference = { key: string; alt: string };
export type DisplayImage = { src: string; alt: string };
export type PublicServiceCard = { slug: string; title: string; description: string; image?: DisplayImage; isDemo?: boolean };

export const localImages = Object.entries(imagery).map(([label, photo]) => ({ key: photo.src, src: photo.src, label }));

export const contentTag = "forma-public-content";
