type Photo = { src: string; alt: string };
const photo = (name: string, alt: string): Photo => ({ src: "/interiors/" + name + ".webp", alt });

export const imagery = {
  hero: photo("hero", "Petrol-blue sofa, walnut furniture and sunlight in a contemporary apartment"),
  living: photo("living", "Daylit living room with an oatmeal sofa, sage chair and built-in walnut storage"),
  kitchen: photo("kitchen", "Compact kitchen with blue cabinets and a pale tiled backsplash"),
  bedroom: photo("bedroom", "Bedroom with an olive quilt and warm timber headboard"),
  wardrobe: photo("wardrobe", "Walnut wardrobe with sage sliding doors and open shelves"),
  office: photo("office", "Built-in walnut desk with a blue backing and integrated shelves"),
  materials: photo("materials", "Walnut, blue laminate, ivory, woven fabric and ochre finish samples"),
  dining: photo("dining", "Compact apartment dining nook with a round table and sage banquette"),
};

export const studio = { name: "AAVEN Living", location: "Kolkata, India" };
export const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Design Ideas", href: "#design-ideas" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#consultation" },
];

export type Concept = {
  id: string;
  title: string;
  category: string;
  image: Photo;
  summary: string;
  detail: string;
  isDemo?: boolean;
};

export const projects: readonly Concept[] = [
  { id: "blue-apartment", title: "The Blue Apartment", category: "3 BHK living concept", image: imagery.hero, summary: "Petrol upholstery and warm walnut ground an open living area.", detail: "The seating group leaves a clear path to the balcony. Low furniture keeps the room open to daylight, while closed storage makes room for the things a family uses every day." },
  { id: "oak-kitchen", title: "The Oak Kitchen", category: "Modular kitchen concept", image: imagery.kitchen, summary: "A compact L-shaped kitchen that makes prep space count.", detail: "Deep drawers keep pots near the hob, with a continuous stretch of worktop for prep. Lighting under the upper cabinets falls directly on the work surface." },
  { id: "sunday-home", title: "The Sunday Home", category: "Compact 2 BHK concept", image: imagery.dining, summary: "A dining nook with space for guests and everyday storage.", detail: "A banquette fits against the wall, leaving room to move around the table. Drawers beneath the seat store linens and board games close to where they are used." },
  { id: "study-nook", title: "The Study Nook", category: "Home-office concept", image: imagery.office, summary: "A focused workspace that fits inside an existing alcove.", detail: "Side light falls across the desk, with a task lamp for evening work. Shallow shelves keep books in reach, while a cable channel frees up the worktop." },
];

export const rooms = [
  { label: "Living Room", title: "A living room with room to move", image: imagery.living, description: "Keep a clear path through the room and give everyday clutter a home behind closed doors.", details: ["Closed media storage", "Clear balcony access"], project: "blue-apartment" },
  { label: "Kitchen", title: "A kitchen built around prep", image: imagery.kitchen, description: "Group the sink, prep surface and hob so cooking takes fewer steps.", details: ["Deep pan drawers", "Under-cabinet task lighting"], project: "oak-kitchen" },
  { label: "Bedroom", title: "A calmer place to end the day", image: imagery.bedroom, description: "Keep bedside surfaces free and use separate lighting for reading and getting ready.", details: ["Wall-mounted reading lights", "Layered window coverings"] },
  { label: "Wardrobe", title: "Storage shaped around your routine", image: imagery.wardrobe, description: "Put everyday clothes at eye level and reserve the higher shelves for seasonal items.", details: ["Full-height storage", "Sliding doors for tight passages"] },
  { label: "Home Office", title: "A workspace that fits your home", image: imagery.office, description: "Make use of a quiet alcove, with light from the side and a clear surface for work.", details: ["Shallow shelves", "Concealed cable routing"], project: "study-nook" },
];

export type Service = { label: string; image: Photo; description: string };

export const services: readonly Service[] = [
  { label: "Full-Home Interiors", image: imagery.dining, description: "A coordinated plan for your apartment, with furniture layouts, room-by-room storage, a finish palette and lighting concepts." },
  { label: "Modular Kitchens", image: imagery.kitchen, description: "Kitchen layouts, cabinet elevations and storage planning based on how you cook, clean and shop." },
  { label: "Wardrobes and Storage", image: imagery.wardrobe, description: "Joinery concepts and internal layouts sized around what you own and how often you use it." },
  { label: "Renovation", image: imagery.living, description: "A plan for what to keep, repair or replace, with proposed layouts and finish changes for the areas you want to update." },
  { label: "Design Consultation", image: imagery.materials, description: "A focused discussion about your layout, priorities and materials, with practical next steps for your space." },
];

export const process = [
  { title: "Share your requirements", text: "Tell us how you use your home, what needs to change and what you want to keep." },
  { title: "Explore concepts and layouts", text: "Compare ways to arrange the rooms and decide where storage, light and colour will help most." },
  { title: "Finalize design and estimate", text: "Confirm materials and scope so an itemised estimate can be prepared." },
  { title: "Coordinate execution", text: "Agree who will handle site work and what drawings, decisions and handovers they need." },
];

export const faqs = [
  { question: "What happens in a design consultation?", answer: "The first conversation covers the space, how you live in it and what you want to change. It helps define the scope and what information is needed to develop ideas." },
  { question: "What should I prepare?", answer: "Bring a floor plan if you have one, a few photos, rough dimensions and a list of priorities. Inspiration images and a budget range can help too." },
  { question: "Can I choose my own materials?", answer: "Yes. Material choices can be discussed alongside maintenance, durability and how the samples look in your home's daylight." },
  { question: "How is an estimate developed?", answer: "An estimate follows the agreed scope, dimensions, finishes and joinery details. Changes to those decisions can affect the final figures." },
];