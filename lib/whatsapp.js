export const WHATSAPP_NUMBER = "5515998454889";
export const WHATSAPP_DISPLAY = "(15) 99845-4889";
export const INSTAGRAM_URL = "https://www.instagram.com/efshop_oficial/";

export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_MESSAGES = {
  generic: "Olá! Vim pelo site da Efshop e gostaria de solicitar um orçamento.",
  product: (name) =>
    `Olá! Tenho interesse no produto: ${name}. Poderiam me enviar um orçamento?`,
  faq: "Olá! Tenho uma dúvida sobre os produtos da Efshop.",
  location: "Olá! Gostaria de saber como chegar até a loja da Efshop.",
};
