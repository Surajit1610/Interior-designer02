import { faqs, process, rooms } from "./content";

export const homepageText = {
  heroEyebrow: ["Hero label", "Residential interiors · Kolkata"],
  heroHeading: ["Hero heading, first line", "Make room for"],
  heroAccent: ["Hero heading, accent line", "better living."],
  heroDescription: ["Hero description", "Thoughtful interiors for the way you live, from the first idea to the finishing detail."],
  heroCaption: ["Hero image caption", "The Blue Apartment"],
  heroImageLabel: ["Hero image credit or label", "Design visualization"],
  roomsHeading: ["Room explorer heading", "Explore by room."],
  roomsDescription: ["Room explorer introduction", "Start with the room you want to change. See how layout, lighting and storage can make it easier to live in."],
  projectsHeading: ["Projects heading", "Ideas for real life."],
  servicesHeading: ["Services heading", "How we can help."],
  servicesDescription: ["Services introduction", "Plan one room or bring a whole apartment together."],
  approachHeading: ["Design approach heading", "Materials that earn their place."],
  approachText: ["Design approach, first paragraph", "In a compact home, a drawer under the dining bench can free up a whole cupboard. Washable upholstery makes a favourite seat easier to live with, and a matte finish keeps glare down near a bright window."],
  approachNotes: ["Design approach, second paragraph", "For The Sunday Home, warm walnut and soft sage carry from the dining nook to the storage, with a little ochre in the textiles."],
  approachCaption: ["Materials collage caption", "The Sunday Home · Concept and material palette"],
  processHeading: ["Process heading", "From brief to plan."],
  consultationHeading: ["Consultation heading", "Tell us about"],
  consultationHeadingEnd: ["Consultation heading, second line", "your home."],
  consultationDescription: ["Consultation introduction", "Share a few details about your space, what you need and where you’d like to begin."],
  faqHeading: ["FAQ heading", "Before we begin."],
  footerLocation: ["Footer location", "Kolkata, India"],
} as const;

export const homepageTextFields: [key: string, label: string, defaultValue: string][] = [
  ...Object.entries(homepageText).map(([key, [label, value]]): [string, string, string] => [key, label, value]),
  ...rooms.flatMap((room, index): [string, string, string][] => [
    ["roomTitle" + index, room.label + " title", room.title],
    ["roomDescription" + index, room.label + " description", room.description],
    ["roomDetails" + index, room.label + " practical details, one per line", room.details.join("\n")],
  ]),
  ...process.flatMap((step, index): [string, string, string][] => [
    ["stepTitle" + index, "Step " + (index + 1) + " title", step.title],
    ["stepText" + index, "Step " + (index + 1) + " description", step.text],
  ]),
  ...faqs.flatMap((faq, index): [string, string, string][] => [
    ["faqQuestion" + index, "FAQ " + (index + 1) + " question", faq.question],
    ["faqAnswer" + index, "FAQ " + (index + 1) + " answer", faq.answer],
  ]),
];

export const homepageImageFields: [key: string, label: string, limit: number][] = [
  ["hero", "Hero image", 1],
  ["approachRoom", "Design approach room image", 1],
  ["approachSample", "Material sample image", 1],
  ...rooms.map((room, index): [string, string, number] => ["room" + index, room.label + " image", 1]),
];