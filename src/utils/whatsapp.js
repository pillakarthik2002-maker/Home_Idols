import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Builds a WhatsApp click-to-chat URL with an encoded pre-filled message.
 * @param {string} [customMessage]
 * @returns {string}
 */
export function buildWhatsAppUrl(customMessage) {
  const message = customMessage || SITE_CONFIG.defaultWhatsappMessage;
  const number = SITE_CONFIG.whatsappNumber.replace(/[^0-9A-Za-z]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a product-specific WhatsApp enquiry message.
 * @param {string} productName
 * @returns {string}
 */
export function buildProductEnquiryUrl(productName) {
  const message = `Hello HOME IDOLS, I am interested in your ${productName}. Could you please share the price and available sizes?`;
  return buildWhatsAppUrl(message);
}
