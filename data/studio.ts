import { projects as concepts, services as offerings, studio as aaven } from "../app/content";

export const studio = {
  name: aaven.name,
  intro: "Thoughtful interiors for the way you live, from the first idea to the finishing detail.",
};

export const projects = concepts.map((item) => ({
  slug: item.id, name: item.title, category: item.category, image: item.image.src,
  alt: item.image.alt, description: item.summary, detail: item.detail,
}));

export const services = offerings.map((item) => ({
  slug: item.label.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-"),
  title: item.label, description: item.description, image: item.image.src, alt: item.image.alt,
}));