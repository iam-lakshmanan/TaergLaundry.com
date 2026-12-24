import content from "./content.json";
export const { services, home, about } = content;
export const socials = content.socials as {
  instagram?: string;
  facebook?: string;
};
export type Service = (typeof services)[number];
export type ArticleBlock = { type: string; text?: string; items?: string[] };
export type Article = {
  slug: string;
  title: string;
  date: string;
  image: string;
  blocks: ArticleBlock[];
  minutes: number;
  faqs: { question: string; answer: string }[];
};
export const articles = content.articles as Article[];
export const contact = {
  phone: "+91 98407 72110",
  tel: "+919840772110",
  whatsapp: "919840772110",
  email: "taerglaundry@gmail.com",
  address:
    "Flat No. 192, HIG Type Shop No.3, Ground Floor, 7th Cross Street, Nolambur Phase-II, Chennai-600095.",
  maps: "https://www.google.com/maps/search/?api=1&query=Taerg+Laundry+Nolambur+Chennai",
};
export const serviceEnquiryMessage =
  "Hello TAERG Laundry! I'm interested in your garment care services, including fabric-specific cleaning and doorstep pickup. Please contact me about the right service for my clothes.";
export const serviceWhatsAppUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(serviceEnquiryMessage)}`;
export const pickupWhatsAppUrl = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hello TAERG Laundry! I'd like to arrange a doorstep pickup for my garments in Chennai. Please share the available pickup slots.")}`;
export const bookingUrl = (slug?: string) =>
  "/contact/" + (slug ? "?service=" + slug : "") + "#enquiry";
export function titleCase(text: string) {
  if (text !== text.toUpperCase()) return text;
  return text
    .toLowerCase()
    .replace(/(^|\s)([a-zà-ÿ])/g, (_, a, b) => a + b.toUpperCase())
    .replace("Taerg", "TAERG");
}
