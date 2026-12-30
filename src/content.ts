export const contact = {
  email: (import.meta.env.VITE_CONTACT_EMAIL || "").trim(),
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  endpoint: (import.meta.env.VITE_ENQUIRY_ENDPOINT || "").trim(),
};

export const projects = [
  {
    name: "Devil’s Den Café",
    image: "devils-den-preview.jpg",
    type: "Café website",
    status: "Demo",
    url: "https://jack09378.github.io/devils-den-cafe-demo/",
    brief: "An independent café website concept that pairs warm visual storytelling with a digital menu and interactive ordering experience.",
    detail: "Designed for a vegetarian café in Motera, Ahmedabad, this unofficial concept includes a browsable menu, shopping cart, gallery and visit information. Orders and payments are simulated; it is not an official client website.",
    stack: "HTML · CSS · JavaScript",
  },
  {
    name: "DevStudio",
    image: "devstudio.webp",
    type: "Business portfolio",
    status: "Live",
    url: "https://jack09378.github.io/Website-Portfolio/",
    brief: "A digital services portfolio built to explain web development solutions and guide prospective clients to an enquiry.",
    detail: "A dark visual system, interactive project previews, responsive service sections and a structured project enquiry interface.",
    stack: "React · Vite · Tailwind CSS",
  },
  {
    name: "The Katara Press",
    image: "press-original.webp",
    type: "Creative portfolio",
    status: "Live",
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
