/**
 * Contact settings used across the site. Change a value here and it updates everywhere.
 *
 * NOTE: WHATSAPP_NUMBER is the site's published phone number and still needs to be
 * confirmed by management. International format, digits only (233 = Ghana).
 */
export const WHATSAPP_NUMBER = '233201233215';

export const WHATSAPP_MESSAGE = "Hello Becc Academy, I'd like to know more about your programmes.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
