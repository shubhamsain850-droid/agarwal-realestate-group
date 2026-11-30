export const CONTACT_PHONE_DISPLAY = '+91 95490 09010';
export const CONTACT_PHONE_E164 = '+919549009010';
export const WHATSAPP_NUMBER = '919549009010';

export const createWhatsAppUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
