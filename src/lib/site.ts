export const SITE = {
  name: "FELIX CREATIVE HUB",
  headline: "We Bring Your Creative Ideas to Life.",
  tagline:
    "Your trusted creative partner for graphic design, branding, video editing and powerful visual communication.",
  phoneDisplay: "0741 447 740",
  phoneTel: "+254741447740",
  email: "hello@felixcreativehub.com",
  whatsappDefaultMessage:
    "Hello Felix Creative Hub! I'd like to discuss a creative project.",
};

export function whatsappLink(message: string = SITE.whatsappDefaultMessage) {
  return `https://wa.me/254741447740?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  return `tel:${SITE.phoneTel}`;
}

export const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/felixcreativehub" },
  { label: "Facebook", href: "https://www.facebook.com/felixkinyanjui.ba" },
  { label: "TikTok", href: "https://www.tiktok.com/@felixcreativehub1" },
  { label: "X", href: "https://x.com/felixcreativehub" },
];

export const SERVICES = [
  {
    id: "graphic-design",
    title: "Graphic Design",
    blurb:
      "Scroll-stopping designs that make your business impossible to ignore.",
    items: [
      "Logos",
      "Posters & flyers",
      "Banners",
      "Business cards",
      "Social media designs",
      "Advertising materials",
    ],
  },
  {
    id: "branding",
    title: "Branding",
    blurb:
      "A brand identity with the polish and consistency of the world's best.",
    items: [
      "Brand identity",
      "Business branding",
      "Product branding",
      "Corporate identity",
      "Promotional branding",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    blurb:
      "Cinematic edits and adverts that turn viewers into paying customers.",
    items: [
      "Promotional videos",
      "Business adverts",
      "Social media videos",
      "Video production",
      "Creative editing",
    ],
  },
] as const;
