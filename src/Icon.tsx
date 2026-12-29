type IconName = "home" | "services" | "contact" | "whatsapp";
export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "home" && <><path d="M3 10.5 12 3l9 7.5M5.5 9v11h13V9"/><path d="M10 20v-6h4v6"/></>}
    {name === "services" && <><rect x="3" y="7" width="18" height="14" rx="1.5"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></>}
    {name === "contact" && <><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 7 8.5-7"/></>}
    {name === "whatsapp" && <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3 20.5l1.4-5.1A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M9 7.5c-.7-.5-1.5.3-1.5 1.2 0 3.2 3.8 7 6.8 7.1.9 0 1.7-.7 1.9-1.6l-2.7-1.6-1.1 1.1a9 9 0 0 1-3-3l1-1.1L9 7.5Z"/></>}
  </svg>;
}
