/**
 * Central Studio Configuration for VEYORA DIGITAL.
 * Pre-populated with verified contact details from the official Veyora Digital reference
 * and overrideable via Vite environment variables (VITE_STUDIO_*).
 * Social URLs are intentionally empty until configured so zero fake URLs or dead links exist.
 */
export const STUDIO_CONFIG = {
  brandName: 'VEYORA DIGITAL',
  founderName: 'Mohamed Saad',
  email: import.meta.env.VITE_STUDIO_EMAIL || 'mohamedsaadbouazer@gmail.com',
  whatsappNumber: (import.meta.env.VITE_STUDIO_WHATSAPP || '34624529334').replace(/[^\d]/g, ''),
  whatsappDisplay: '+34 624 529 334',
  instagramUrl: import.meta.env.VITE_STUDIO_INSTAGRAM_URL || '',
  linkedinUrl: import.meta.env.VITE_STUDIO_LINKEDIN_URL || '',
  liveProjects: {
    bombayMarrakech: 'https://bombay-marrakech-table-stories.lovable.app',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${encoded}`;
}
