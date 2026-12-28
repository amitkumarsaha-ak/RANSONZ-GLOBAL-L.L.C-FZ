export const COMPANY = {
  name: 'RANSONZ GLOBAL L.L.C-FZ',
  shortName: 'RANSONZ GLOBAL',
  tagline: 'Engineered Fire Protection, Life Safety & Industrial Firefighting Solutions',
  phone: '+971 50 364 8415',
  phoneRaw: '+971503648415',
  whatsappNumber: '971503648415',
  whatsappBaseUrl: 'https://wa.me/971503648415',
  email: 'info@ransonzglobal.ae',
  social: {
    linkedin: 'https://www.linkedin.com/company/ransonz-global',
    facebook: 'https://www.facebook.com/ransonzglobal',
  },
  address: 'Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, UAE',
  shortAddress: 'Meydan Grandstand, Nad Al Sheba, Dubai, UAE',
  workingHours: 'Mon – Sat: 8:30 AM – 6:30 PM GST',
  certifications: [
    'UL Listed',
    'FM Approved',
    'LPCB Certified',
    'NFPA Compliant',
    'UAE Civil Defense Approved',
    'ISO 9001:2015',
  ],
};

export function getWhatsAppProductUrl(productName?: string, sku?: string): string {
  const text = productName
    ? `Hello RANSONZ GLOBAL L.L.C-FZ, I would like to request a quote / place an inquiry for: ${productName}${sku ? ` (SKU: ${sku})` : ''}.`
    : 'Hello RANSONZ GLOBAL L.L.C-FZ, I would like to inquire about your fire protection & safety equipment.';
  return `${COMPANY.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
