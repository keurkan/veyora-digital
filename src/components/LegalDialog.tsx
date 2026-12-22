import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { STUDIO_CONFIG } from '../config/studio';

interface LegalDialogProps {
  activeDoc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalDialog: React.FC<LegalDialogProps> = ({ activeDoc, onClose }) => {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeDoc) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeDoc]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener('click', handleBackdropClick);
      return () => dialog.removeEventListener('click', handleBackdropClick);
    }
  }, []);

  const content =
    activeDoc === 'privacy'
      ? t.legal.privacy
      : activeDoc === 'terms'
      ? t.legal.terms
      : null;

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="legal-dialog-title"
      onClose={onClose}
      className="veyora-dialog"
    >
      {content && (
        <div className="flex max-h-[85svh] flex-col overflow-hidden">
          <div className="flex items-center justify-between border-b border-[#F5F3EF]/12 bg-[#12151B] px-6 py-4 sm:px-8">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C8A66A]">
              VEYORA DIGITAL · {t.legal.lastUpdatedLabel} {t.legal.lastUpdatedDate}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.legal.backToStudio}
              autoFocus
              className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F3EF]/15 bg-[#090B0F] text-[#F5F3EF] hover:border-[#C8A66A] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-6">
            <h1
              id="legal-dialog-title"
              className="font-display text-2xl sm:text-3xl font-semibold uppercase tracking-[-0.015em] text-[#F5F3EF]"
            >
              {content.title}
            </h1>
            <p className="text-base leading-[1.7] text-[#9297A1]">{content.intro}</p>

            <div className="space-y-6 border-t border-[#F5F3EF]/12 pt-6">
              {content.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-[#C8A66A]">
                    {sec.heading}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.75] text-[#F5F3EF]/85">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-[#F5F3EF]/12 pt-6 text-xs text-[#9297A1]">
              <span>Contact: </span>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="text-[#C8A66A] hover:underline"
              >
                {STUDIO_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
