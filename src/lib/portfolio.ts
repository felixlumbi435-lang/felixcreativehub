import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const CATEGORIES = ["Logo Designs", "Posters & Flyers", "Banners", "Business Branding", "Social Media Designs", "Video Editing"] as const;

export type PortfolioItem = { id: string; title: string; category: string; description: string | null; image_url: string; sort_order: number; created_at: string };

const ASSET_HOST = "https://id-preview--e2e2b20e-2378-4489-b07d-eb82d7b621dc.lovable.app";
const abs = (url: string) => (url.startsWith("/") ? ASSET_HOST + url : url);
const row = (id: string, title: string, category: string, description: string, image_url: string, sort_order: number, created_at: string): PortfolioItem => ({ id, title, category, description, image_url: abs(image_url), sort_order, created_at });

// Real rows exported from Lovable Cloud portfolio_items (2026-12-21); fallback
// when the Supabase query errors or returns no rows on static hosting.
const FALLBACK: PortfolioItem[] = [
  row("44500d00-9b5a-4ca6-a5a3-c22d9ad11f25", "Felix Creative Hub Official Welcome Poster", "Posters & Flyers", "Signature brand welcome flyer presenting the full range of Felix Creative Hub services, with direct contact 0741 447 740.", "/__l5e/assets-v1/0155eb50-8c91-4429-8cfd-abf54539b9ef/poster-welcome.jpg", 1, "2026-10-30T11:10:27.093963+00:00"),
  row("cae08f72-1683-4d61-a3bb-bf131dfcb6d5", "FCH Signature Logo", "Logo Designs", "Golden metallic monogram logo crafted for the Felix Creative Hub brand identity.", "/__l5e/assets-v1/3cc7a0f9-37ed-4e0a-9a42-62aaac0b31b8/logo-fch-gold.jpg", 2, "2026-10-30T11:10:27.093963+00:00"),
  row("231a2576-b4e8-4c54-9fe5-9bf2774a92b8", "Sport Fashion 50% Off Sale Poster", "Posters & Flyers", "Bold sneaker promo with high-contrast sports styling and a 50% off campaign offer.", "/__l5e/assets-v1/720045f3-5821-4bfa-9534-2e082390eaaa/poster-sport-fashion.jpg", 3, "2026-11-02T06:56:31.137354+00:00"),
  row("5b89911e-62cf-4e7e-90c1-b425c51b6b24", "Denimar Shoe Collection Poster", "Posters & Flyers", "Premium product showcase poster for the Denimar shoe collection with a Ksh 999 per metre banner offer.", "/__l5e/assets-v1/c98634aa-0799-42d5-ae21-d6a6f1ada086/poster-denimar.jpg", 4, "2026-11-02T06:56:31.137354+00:00"),
  row("2ae6ec7b-d155-49e3-948c-0d45a509005a", "Delicious Coffee Special Offer Flyer", "Social Media Designs", "Square social media promo with a 50% discount callout and a direct order contact line.", "/__l5e/assets-v1/d0e229f4-3587-42fb-9f79-3d1a717ac460/flyer-coffee-offer.jpg", 5, "2026-10-30T11:10:27.093963+00:00"),
  row("5cfe4b1a-ae7e-4dba-867d-f9bf59354672", "Sport Fashion Banner & Sticker Campaign", "Banners", "Campaign creative advertising custom banners and stickers from Felix Creative Hub.", "/__l5e/assets-v1/2ce34aaf-3fcc-4622-9b82-c20271b22916/banner-sport-sticker.jpg", 6, "2026-10-30T11:10:27.093963+00:00"),
  row("7f680a94-5907-4486-acc5-5f951e0c70a0", "Velara Corporate Identity", "Business Branding", "Complete stationery system — cards, letterhead and envelope with a confident royal blue signature.", "/__l5e/assets-v1/c9157930-8874-40ee-bf4e-903b756ca6d5/work-branding.jpg", 7, "2026-10-30T11:10:27.093963+00:00"),
  row("807514b1-a5bc-44e6-a036-d668372c6073", "A Greater Tomorrow — Film Edit", "Video Editing", "Cinematic promo cut with color grading, sound design and title work from raw footage to final render.", "/__l5e/assets-v1/f08d357d-6711-4464-b702-c97d810f8667/work-video.jpg", 8, "2026-10-30T11:10:27.093963+00:00"),
  row("fd445314-932b-4b28-bce5-316452618b70", "Freshpoint Butchery Banner", "Banners", "A bold Freshpoint Butchery banner showcasing fresh meat selections in a bright, high-impact layout.", "/__l5e/assets-v1/c7003d52-d07b-46a7-b7d4-4d85ee3817f1/freshpoint-meat-banner.png", 9, "2026-12-07T07:02:42.335009+00:00"),
  row("da8d5525-8b7a-4627-b09d-7b67ba59e3ec", "Tonoko International Enterprise Logo", "Logo Designs", "A blue-and-orange corporate logo with a globe motif for Tonoko International Enterprise Ltd.", "/__l5e/assets-v1/78306a7d-756c-45bd-8b68-9953401cda51/tonoko-international-logo.png", 10, "2026-12-07T07:02:42.335009+00:00"),
  row("993bcd92-151c-4b74-be40-d98f708e383b", "Crown Cutz Hair Style Banner", "Banners", "A grooming and salon promotion for Crown Cutz, featuring service details and haircut inspiration.", "/__l5e/assets-v1/cc9b8ef0-76bb-472f-adf2-c031b125b9e6/crown-cutz-hair-style.png", 11, "2026-12-07T07:02:42.335009+00:00"),
  row("ed9bb088-538d-4a13-9ccc-9725f2df2dd4", "Felix Lumbi Business Card & Contact Sheet", "Business Branding", "A two-piece business card and contact design for Felix Creative Hub, with creative and digital service details.", "/__l5e/assets-v1/22465d42-1a80-46d5-85c5-0a2d92f117b4/felix-lumbi-business-card.png", 12, "2026-12-07T07:02:42.335009+00:00"),
  row("5ff4cbbe-3ee1-4440-89fa-6bddc152cf7b", "Delicious Food Restaurant Promotion", "Social Media Designs", "A restaurant promotion featuring meal photography, ordering options and Nairobi contact details.", "/__l5e/assets-v1/dc02356f-39bb-4a73-8a6b-6b5ef7aca8c0/delicious-food-promo.png", 13, "2026-12-07T07:02:42.335009+00:00"),
  row("56120d66-e37c-406e-8307-cb7339c85068", "Smart Parlour Salon Poster", "Posters & Flyers", "A detailed salon and barbershop service poster for Smart Parlour, with booking information.", "/__l5e/assets-v1/5e664671-4973-464e-a7ee-f219116352ae/smart-parlour-poster.png", 14, "2026-12-07T07:02:42.335009+00:00"),
  row("c98a6849-ec55-4d22-a2d1-9c40a92361da", "Smart Cereals Shop Banner", "Banners", "A colorful Smart Cereals banner promoting fresh grains and the shop’s product selection.", "/__l5e/assets-v1/de5b8b80-f428-4aa1-8f44-637e6c6e994d/smart-cereals-banner.png", 15, "2026-12-07T07:02:42.335009+00:00"),
  row("92a7682c-832b-471d-aaf0-c7e2df4c6bcc", "Christmond Investment Agency Poster", "Posters & Flyers", "A high-visibility agency poster featuring Safaricom, M-Pesa and banking services with contact information.", "/__l5e/assets-v1/9e546342-8515-4d9b-89ea-f0710562eae4/christmond-investment-banner.png", 16, "2026-12-07T07:02:42.335009+00:00"),
  row("784de22c-c727-46d6-923a-6d7b216e4817", "Bite Hub Hotel Food Promotion", "Social Media Designs", "A food promotion for Bite Hub Hotel with menu highlights and delivery information.", "/__l5e/assets-v1/edcff8a0-370f-4615-8358-e239a21df924/bite-hub-hotel-promo.png", 17, "2026-12-07T07:02:42.335009+00:00"),
];

export const portfolioQueryOptions = queryOptions({
  queryKey: ["portfolio"],
  queryFn: async (): Promise<PortfolioItem[]> => {
    try {
      const { data, error } = await supabase.from("portfolio_items").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false });
      if (error || !data || data.length === 0) return FALLBACK;
      return (data as PortfolioItem[]).map((item) => ({ ...item, image_url: abs(item.image_url) }));
    } catch { return FALLBACK; }
  },
});
