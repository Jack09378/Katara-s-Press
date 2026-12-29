export const contact = {
  email: (import.meta.env.VITE_CONTACT_EMAIL || "").trim(),
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT || "").trim(),
};

export const projects = [
  {
    name: "DevStudio",
    image: "devstudio.webp",
    type: "Business portfolio",
    url: "https://jack09378.github.io/Website-Portfolio/",
    brief: "A digital services portfolio built to explain web development solutions and guide prospective clients to an enquiry.",
    detail: "A dark visual system, interactive project previews, responsive service sections and a structured project enquiry interface.",
    stack: "React · Vite · Tailwind CSS",
  },
  {
    name: "The Katara Press",
    image: "press-original.webp",
    type: "Creative portfolio",
    url: "https://jack09378.github.io/Katara-s-Press/",
    brief: "My original vintage newspaper-inspired portfolio, with a custom engraved portrait and editorial typography.",
    detail: "A responsive editorial layout, scroll-driven motion, a project reader, smooth interactions and an optional motion switch. The screenshot shows the original edition; the link opens the current live website.",
    stack: "React · TypeScript · GSAP · Lenis",
  },
];
export const services = [
  ["Web design", "Visual identity, user journeys and responsive interfaces designed around your business."],
  ["Development", "Custom websites and web applications, from frontend to backend and integrations."],
  ["Online stores", "Product catalogues, carts, checkout and payment integration."],
  ["Launch & care", "Domain setup, deployment, performance checks and ongoing updates."],
];
