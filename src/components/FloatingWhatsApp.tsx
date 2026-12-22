import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppUrl } from '../config/studio';

/**
 * Persistent Fixed Floating WhatsApp Button
 * Hitbox is strictly constrained to the 54x54 / 62x62 circular button (tooltip is absolute + pointer-events-none)
 * so it never occludes nearby footer links or page controls on desktop or mobile.
 */
export const FloatingWhatsApp: React.FC = () => {
  const { t } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(t.whatsappFloat.prefillMessage);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat.ariaLabel}
      className="group fixed right-4 bottom-4 sm:right-7 sm:bottom-7 z-30 flex h-[54px] w-[54px] sm:h-[62px] sm:w-[62px] items-center justify-center rounded-full border border-[#C8A66A]/45 bg-[#090B0F] text-[#C8A66A] shadow-[0_16px_45px_-14px_rgba(200,166,106,0.42)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A66A] hover:bg-[#12151B]"
    >
      {/* Subtle Desktop Hover Label — strictly out-of-flow and pointer-events-none */}
      <span
        aria-hidden="true"
        className="pointer-events-none invisible md:visible absolute right-full mr-3.5 whitespace-nowrap translate-x-2 border border-[#C8A66A]/35 bg-[#090B0F]/95 px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#F5F3EF] opacity-0 shadow-xl backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
      >
        {t.whatsappFloat.tooltip}
      </span>

      {/* Subtle online availability dot */}
      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#090B0F] bg-emerald-400"
      />

      {/* Crisp WhatsApp Vector Mark */}
      <svg
        width="25"
        height="25"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.11 19.76 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.05 3.67C14.25 3.67 16.32 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.57 13.99C16.32 13.87 15.1 13.27 14.87 13.18C14.64 13.1 14.48 13.06 14.31 13.3C14.14 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 12.99 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.48 11.14 9.6 11.01 9.73 10.88C9.84 10.77 9.98 10.59 10.1 10.45C10.22 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.6C10.27 9.48 9.77 8.26 9.57 7.76C9.37 7.28 9.16 7.34 9.01 7.33C8.87 7.32 8.7 7.32 8.54 7.32C8.37 7.32 8.1 7.38 7.88 7.63C7.65 7.88 7.01 8.48 7.01 9.7C7.01 10.92 7.9 12.1 8.02 12.27C8.15 12.43 9.77 14.94 12.26 16.01C12.85 16.27 13.31 16.42 13.67 16.54C14.26 16.73 14.8 16.7 15.23 16.64C15.71 16.57 16.69 16.04 16.9 15.46C17.11 14.88 17.11 14.39 17.05 14.28C16.98 14.18 16.82 14.11 16.57 13.99Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
};
