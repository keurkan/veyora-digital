import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  InquiryBudgetId,
  InquiryCategoryId,
  InquiryNeedId,
} from '../i18n/translations';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studio';
import { Reveal } from './Reveal';

export interface InquiryPreset {
  category?: InquiryCategoryId;
  need?: InquiryNeedId;
  token?: number;
}

interface ContactSectionProps {
  preset: InquiryPreset | null;
  onOpenPrivacy: () => void;
}

interface FormValues {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  category: InquiryCategoryId | '';
  needs: InquiryNeedId[];
  budget: InquiryBudgetId | '';
  message: string;
  privacyConsent: boolean;
  companyWebsite: string; // Honeypot field
}

type FieldKey =
  | 'name'
  | 'businessName'
  | 'email'
  | 'phone'
  | 'category'
  | 'needs'
  | 'budget'
  | 'message'
  | 'privacyConsent';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,38}$/;

const CATEGORY_ORDER: InquiryCategoryId[] = [
  'hospitality',
  'restaurant',
  'beauty',
  'healthcare',
  'realestate',
  'automotive',
  'education',
  'other',
];

const NEEDS_ORDER: InquiryNeedId[] = [
  'website',
  'booking',
  'catalog',
  'platform',
  'optimization',
  'custom',
];

const BUDGET_ORDER: InquiryBudgetId[] = [
  'under-3k',
  '3k-6k',
  '6k-10k',
  '10k-20k',
  'above-20k',
  'unsure',
];

const INITIAL_VALUES: FormValues = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  category: '',
  needs: [],
  budget: '',
  message: '',
  privacyConsent: false,
  companyWebsite: '',
};

export const ContactSection: React.FC<ContactSectionProps> = ({ preset, onOpenPrivacy }) => {
  const { locale, t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<'generic' | 'rate_limited' | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    inquiryId: string;
    createdAt: string;
  } | null>(null);

  const stepHeadingRef = useRef<HTMLHeadingElement | null>(null);

  // Apply external presets when user clicks a Service CTA, Industry CTA, or Case Study CTA
  useEffect(() => {
    if (!preset) return;
    setValues((prev) => {
      const nextNeeds =
        preset.need && !prev.needs.includes(preset.need)
          ? [...prev.needs, preset.need]
          : prev.needs;
      return {
        ...prev,
        category: preset.category || prev.category,
        needs: nextNeeds,
      };
    });
  }, [preset]);

  const validateSingleField = (field: FieldKey, current: FormValues): boolean => {
    switch (field) {
      case 'name':
        return current.name.trim().length >= 2;
      case 'businessName':
        return current.businessName.trim().length >= 2;
      case 'email':
        return EMAIL_RE.test(current.email.trim());
      case 'phone':
        return PHONE_RE.test(current.phone.trim());
      case 'category':
        return current.category !== '';
      case 'needs':
        return current.needs.length > 0;
      case 'budget':
        return current.budget !== '';
      case 'message':
        return current.message.trim().length >= 15;
      case 'privacyConsent':
        return current.privacyConsent === true;
    }
  };

  // Validate on blur after interaction per Modern Web Guidance
  const handleBlur = (field: FieldKey) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const valid = validateSingleField(field, values);
    setErrors((prev) => ({ ...prev, [field]: !valid }));
  };

  // Clear error immediately on input when valid
  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    const nextValues = { ...values, [key]: value };
    setValues(nextValues);
    if (key in errors && errors[key as FieldKey]) {
      const isValidNow = validateSingleField(key as FieldKey, nextValues);
      if (isValidNow) {
        setErrors((prev) => ({ ...prev, [key]: false }));
      }
    }
  };

  const validateStep = (targetStep: 1 | 2 | 3 | 4 | 5): boolean => {
    const fieldsByStep: Record<1 | 2 | 3 | 4 | 5, FieldKey[]> = {
      1: ['name', 'businessName', 'email', 'phone'],
      2: ['category'],
      3: ['needs'],
      4: ['budget'],
      5: ['message', 'privacyConsent'],
    };

    const fields = fieldsByStep[targetStep];
    const nextErrors: Partial<Record<FieldKey, boolean>> = { ...errors };
    const nextTouched: Partial<Record<FieldKey, boolean>> = { ...touched };
    let allValid = true;

    for (const f of fields) {
      nextTouched[f] = true;
      const valid = validateSingleField(f, values);
      nextErrors[f] = !valid;
      if (!valid) allValid = false;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);
    return allValid;
  };

  const goToStep = (next: 1 | 2 | 3 | 4 | 5) => {
    setStep(next);
    setSubmitError(null);
    requestAnimationFrame(() => {
      const heading = stepHeadingRef.current;
      if (!heading) return;
      heading.focus({ preventScroll: true });
      const rect = heading.getBoundingClientRect();
      if (rect.top < 110) {
        window.scrollBy({ top: rect.top - 130, behavior: 'smooth' });
      }
    });
  };

  const handleNextStep = () => {
    if (!validateStep(step)) return;
    if (step < 5) {
      goToStep((step + 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      goToStep((step - 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const toggleNeed = (need: InquiryNeedId) => {
    const exists = values.needs.includes(need);
    const updated = exists
      ? values.needs.filter((item) => item !== need)
      : [...values.needs, need];
    updateField('needs', updated);
  };

  const composeDraftSummaryText = (refId?: string) => {
    const catLabel = values.category ? t.contact.categories[values.category] : '-';
    const needsLabels = values.needs.map((n) => t.contact.needs[n]).join(', ');
    const budgetLabel = values.budget ? t.contact.budgets[values.budget] : '-';

    return [
      refId
        ? `Hello VEYORA DIGITAL — Inquiry Ref: ${refId}`
        : 'Hello VEYORA DIGITAL — Project Inquiry Brief:',
      `Name: ${values.name}`,
      `Business: ${values.businessName}`,
      `Email: ${values.email}`,
      `Phone/WhatsApp: ${values.phone}`,
      `Category: ${catLabel}`,
      `Needs: ${needsLabels}`,
      `Budget: ${budgetLabel}`,
      `Project: ${values.message}`,
    ].join('\n');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    // Ensure all 5 steps are valid before transmitting
    for (const s of [1, 2, 3, 4, 5] as const) {
      if (!validateStep(s)) {
        if (s !== step) goToStep(s);
        return;
      }
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          locale,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (response.status === 429) {
          setSubmitError('rate_limited');
        } else {
          setSubmitError('generic');
        }
        return;
      }

      setSubmittedRecord({
        inquiryId: data.inquiryId,
        createdAt: data.createdAt,
      });
    } catch {
      // Never show a fake success message when network or backend submission fails
      setSubmitError('generic');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues(INITIAL_VALUES);
    setTouched({});
    setErrors({});
    setSubmitError(null);
    setSubmittedRecord(null);
    setStep(1);
  };

  const stepTitles: Record<1 | 2 | 3 | 4 | 5, string> = {
    1: t.contact.steps.step1Title,
    2: t.contact.steps.step2Title,
    3: t.contact.steps.step3Title,
    4: t.contact.steps.step4Title,
    5: t.contact.steps.step5Title,
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F5F3EF] text-[#090B0F] py-24 sm:py-32 lg:py-36 border-t border-[#090B0F]/10"
    >
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Conversation & Verified Contact Details */}
          <Reveal className="lg:col-span-5 min-w-0 flex flex-col justify-between">
            <div>
              <span className="eyebrow text-[#A6854B]">{t.contact.eyebrow}</span>
              <h2 className="mt-4 font-display text-[2rem] sm:text-[2.7rem] lg:text-[3.15rem] font-semibold leading-[1.1] tracking-[-0.02em] uppercase text-[#090B0F]">
                {t.contact.headline}
              </h2>
              <p className="mt-5 text-base sm:text-[1.06rem] leading-[1.72] text-[#090B0F]/72">
                {t.contact.supporting}
              </p>

              {/* Direct WhatsApp Card */}
              <div className="mt-10 border border-[#090B0F]/14 bg-[#EAE6DF]/70 p-6 sm:p-7">
                <p className="eyebrow text-[#090B0F]/70">{t.contact.directTitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#090B0F]/68">
                  {t.contact.whatsappSub}
                </p>

                <a
                  href={buildWhatsAppUrl(t.contact.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-3 bg-[#090B0F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F3EF] transition-colors hover:bg-[#181C24]"
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-emerald-400"
                  />
                  <span>{t.contact.whatsappCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C8A66A]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Configurable Studio Email & Location */}
            <div className="mt-10 space-y-5 border-t border-[#090B0F]/14 pt-8">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A6854B]" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-[#090B0F]/55">{t.contact.emailLabel}</p>
                  <a
                    href={`mailto:${STUDIO_CONFIG.email}`}
                    className="mt-1 inline-block font-medium text-sm sm:text-base text-[#090B0F] underline decoration-[#C8A66A] underline-offset-4 hover:text-[#A6854B]"
                  >
                    {STUDIO_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6854B]" aria-hidden="true" />
                <div>
                  <p className="eyebrow text-[#090B0F]/55">{t.contact.locationLabel}</p>
                  <p className="mt-1 font-medium text-sm sm:text-base text-[#090B0F]">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>

              <p className="pt-2 text-xs leading-relaxed text-[#090B0F]/60">
                {t.contact.responseNote}
              </p>
            </div>
          </Reveal>

          {/* Right Column: 5-Step Project Inquiry Wizard */}
          <Reveal delayMs={100} className="lg:col-span-7 min-w-0">
            <div className="min-w-0 border border-[#090B0F]/15 bg-white p-5 sm:p-9 lg:p-11 shadow-[0_24px_70px_-30px_rgba(9,11,15,0.16)]">
              {submittedRecord ? (
                /* Genuine Verified Backend Success View */
                <div role="status" aria-live="polite" className="py-6 space-y-6">
                  <div className="inline-flex items-center gap-2 border border-emerald-700/25 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.contact.success.badge}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-[#090B0F]">
                    {t.contact.success.title}
                  </h3>

                  <p className="text-base leading-[1.7] text-[#090B0F]/72">
                    {t.contact.success.body}
                  </p>

                  <div className="border border-[#090B0F]/12 bg-[#F5F3EF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#090B0F]/60">
                      {t.contact.success.referenceLabel}
                    </span>
                    <span className="font-mono text-sm font-semibold tracking-[0.16em] text-[#090B0F]">
                      {submittedRecord.inquiryId}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(composeDraftSummaryText(submittedRecord.inquiryId))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#090B0F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F3EF] hover:bg-[#181C24] transition-colors"
                    >
                      <span>{t.contact.success.directWhatsappFollowup}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A66A]" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex min-h-[50px] items-center justify-center border border-[#090B0F]/20 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#090B0F] hover:border-[#090B0F] transition-colors cursor-pointer"
                    >
                      {t.contact.buttons.newInquiry}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  action="/api/inquiries"
                  method="post"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  {/* Accessible 5-Step Progress Tracker */}
                  <nav aria-label="Inquiry form progress" className="mb-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-[#090B0F]/60">
                      <span>
                        {t.contact.stepLabel} 0{step} {t.contact.ofLabel} 05
                      </span>
                      <span className="font-semibold text-[#A6854B]">
                        {stepTitles[step]}
                      </span>
                    </div>

                    <ol className="mt-3.5 grid grid-cols-5 gap-2">
                      {([1, 2, 3, 4, 5] as const).map((s) => {
                        const isCurrent = step === s;
                        const isCompleted = step > s;
                        return (
                          <li key={s}>
                            <button
                              type="button"
                              disabled={!isCompleted && !isCurrent}
                              onClick={() => {
                                if (isCompleted) goToStep(s);
                              }}
                              aria-current={isCurrent ? 'step' : undefined}
                              aria-label={`${t.contact.stepLabel} ${s}: ${stepTitles[s]}`}
                              className={`h-1.5 w-full transition-colors ${
                                isCurrent
                                  ? 'bg-[#C8A66A]'
                                  : isCompleted
                                  ? 'bg-[#090B0F] cursor-pointer hover:bg-[#A6854B]'
                                  : 'bg-[#090B0F]/12'
                              }`}
                            />
                          </li>
                        );
                      })}
                    </ol>
                  </nav>

                  {/* Dynamic Step Heading for Keyboard & Assistive Focus */}
                  <h3
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="scroll-mt-32 font-display text-xl sm:text-2xl font-semibold tracking-[-0.01em] text-[#090B0F] outline-none"
                  >
                    0{step}. {stepTitles[step]}
                  </h3>

                  {/* Honeypot Anti-Spam Field (Hidden from assistive tech & keyboard tab order) */}
                  <div className="visually-hidden" aria-hidden="true">
                    <label htmlFor="veyora-company-website">Company Website</label>
                    <input
                      id="veyora-company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.companyWebsite}
                      onChange={(e) => updateField('companyWebsite', e.target.value)}
                    />
                  </div>

                  {/* STEP 1: Contact Details */}
                  {step === 1 && (
                    <div className="mt-6 space-y-5">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                        >
                          {t.contact.fields.nameLabel} <span aria-hidden="true" className="text-[#A6854B]">*</span>
                        </label>
                        <input
                          id="inquiry-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          enterKeyHint="next"
                          placeholder={t.contact.fields.namePlaceholder}
                          value={values.name}
                          onChange={(e) => updateField('name', e.target.value)}
                          onBlur={() => handleBlur('name')}
                          aria-invalid={touched.name && errors.name ? 'true' : 'false'}
                          aria-describedby={
                            touched.name && errors.name ? 'err-inquiry-name' : undefined
                          }
                          className={`mt-2 block w-full min-h-[50px] border bg-[#F5F3EF]/60 px-4 py-3 text-[#090B0F] placeholder:text-[#090B0F]/38 transition-colors focus:bg-white ${
                            touched.name && errors.name
                              ? 'border-red-700'
                              : 'border-[#090B0F]/20 focus:border-[#090B0F]'
                          }`}
                        />
                        {touched.name && errors.name && (
                          <p
                            id="err-inquiry-name"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-business"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                        >
                          {t.contact.fields.businessLabel}{' '}
                          <span aria-hidden="true" className="text-[#A6854B]">*</span>
                        </label>
                        <input
                          id="inquiry-business"
                          name="businessName"
                          type="text"
                          required
                          autoComplete="organization"
                          enterKeyHint="next"
                          placeholder={t.contact.fields.businessPlaceholder}
                          value={values.businessName}
                          onChange={(e) => updateField('businessName', e.target.value)}
                          onBlur={() => handleBlur('businessName')}
                          aria-invalid={
                            touched.businessName && errors.businessName ? 'true' : 'false'
                          }
                          aria-describedby={
                            touched.businessName && errors.businessName
                              ? 'err-inquiry-business'
                              : undefined
                          }
                          className={`mt-2 block w-full min-h-[50px] border bg-[#F5F3EF]/60 px-4 py-3 text-[#090B0F] placeholder:text-[#090B0F]/38 transition-colors focus:bg-white ${
                            touched.businessName && errors.businessName
                              ? 'border-red-700'
                              : 'border-[#090B0F]/20 focus:border-[#090B0F]'
                          }`}
                        />
                        {touched.businessName && errors.businessName && (
                          <p
                            id="err-inquiry-business"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.errors.businessName}</span>
                          </p>
                        )}
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div className="min-w-0">
                          <label
                            htmlFor="inquiry-email"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                          >
                            {t.contact.fields.emailLabel}{' '}
                            <span aria-hidden="true" className="text-[#A6854B]">*</span>
                          </label>
                          <span id="hint-inquiry-email" className="mt-1 block text-xs text-[#090B0F]/55">
                            {t.contact.fields.emailHint}
                          </span>
                          <input
                            id="inquiry-email"
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                            autoCorrect="off"
                            autoCapitalize="none"
                            spellCheck={false}
                            enterKeyHint="next"
                            placeholder={t.contact.fields.emailPlaceholder}
                            value={values.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            onBlur={() => handleBlur('email')}
                            aria-invalid={touched.email && errors.email ? 'true' : 'false'}
                            aria-describedby={
                              touched.email && errors.email
                                ? 'hint-inquiry-email err-inquiry-email'
                                : 'hint-inquiry-email'
                            }
                            className={`mt-1.5 block w-full min-h-[50px] border bg-[#F5F3EF]/60 px-4 py-3 text-[#090B0F] placeholder:text-[#090B0F]/38 transition-colors focus:bg-white ${
                              touched.email && errors.email
                                ? 'border-red-700'
                                : 'border-[#090B0F]/20 focus:border-[#090B0F]'
                            }`}
                          />
                          {touched.email && errors.email && (
                            <p
                              id="err-inquiry-email"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.contact.errors.email}</span>
                            </p>
                          )}
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor="inquiry-phone"
                            className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                          >
                            {t.contact.fields.phoneLabel}{' '}
                            <span aria-hidden="true" className="text-[#A6854B]">*</span>
                          </label>
                          <span id="hint-inquiry-phone" className="mt-1 block text-xs leading-snug text-[#090B0F]/55">
                            {t.contact.fields.phoneHint}
                          </span>
                          <input
                            id="inquiry-phone"
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            enterKeyHint="next"
                            placeholder={t.contact.fields.phonePlaceholder}
                            value={values.phone}
                            onChange={(e) => updateField('phone', e.target.value)}
                            onBlur={() => handleBlur('phone')}
                            aria-invalid={touched.phone && errors.phone ? 'true' : 'false'}
                            aria-describedby={
                              touched.phone && errors.phone
                                ? 'hint-inquiry-phone err-inquiry-phone'
                                : 'hint-inquiry-phone'
                            }
                            className={`mt-1.5 block w-full min-h-[50px] border bg-[#F5F3EF]/60 px-4 py-3 text-[#090B0F] placeholder:text-[#090B0F]/38 transition-colors focus:bg-white ${
                              touched.phone && errors.phone
                                ? 'border-red-700'
                                : 'border-[#090B0F]/20 focus:border-[#090B0F]'
                            }`}
                          />
                          {touched.phone && errors.phone && (
                            <p
                              id="err-inquiry-phone"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{t.contact.errors.phone}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: Business Category */}
                  {step === 2 && (
                    <fieldset className="mt-6">
                      <legend className="text-sm font-medium text-[#090B0F]/75">
                        {t.contact.fields.categoryLegend} <span aria-hidden="true" className="text-[#A6854B]">*</span>
                      </legend>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {CATEGORY_ORDER.map((cat) => {
                          const selected = values.category === cat;
                          return (
                            <label
                              key={cat}
                              className={`flex min-h-[52px] cursor-pointer items-center justify-between border px-4 py-3.5 transition-all ${
                                selected
                                  ? 'border-[#090B0F] bg-[#090B0F] text-[#F5F3EF]'
                                  : 'border-[#090B0F]/18 bg-[#F5F3EF]/65 text-[#090B0F] hover:border-[#090B0F]/45'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <input
                                  type="radio"
                                  name="category"
                                  value={cat}
                                  checked={selected}
                                  onChange={() => updateField('category', cat)}
                                  className="visually-hidden"
                                />
                                <span className="text-sm font-medium">
                                  {t.contact.categories[cat]}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-[#C8A66A] bg-[#C8A66A] text-[#090B0F]'
                                    : 'border-[#090B0F]/30'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {touched.category && errors.category && (
                        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.contact.errors.category}</span>
                        </p>
                      )}
                    </fieldset>
                  )}

                  {/* STEP 3: What do you need? (Multi-select checkboxes) */}
                  {step === 3 && (
                    <fieldset className="mt-6">
                      <legend className="text-sm font-medium text-[#090B0F]">
                        {t.contact.fields.needsLegend}{' '}
                        <span aria-hidden="true" className="text-[#A6854B]">*</span>
                      </legend>
                      <p className="mt-1 text-xs text-[#090B0F]/60">
                        {t.contact.fields.needsHint}
                      </p>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {NEEDS_ORDER.map((need) => {
                          const checked = values.needs.includes(need);
                          return (
                            <label
                              key={need}
                              className={`flex min-h-[52px] cursor-pointer items-center justify-between border px-4 py-3.5 transition-all ${
                                checked
                                  ? 'border-[#090B0F] bg-[#090B0F] text-[#F5F3EF]'
                                  : 'border-[#090B0F]/18 bg-[#F5F3EF]/65 text-[#090B0F] hover:border-[#090B0F]/45'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  name="needs"
                                  value={need}
                                  checked={checked}
                                  onChange={() => toggleNeed(need)}
                                  className="visually-hidden"
                                />
                                <span className="text-sm font-medium">
                                  {t.contact.needs[need]}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 items-center justify-center border ${
                                  checked
                                    ? 'border-[#C8A66A] bg-[#C8A66A] text-[#090B0F]'
                                    : 'border-[#090B0F]/30'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3" />}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {touched.needs && errors.needs && (
                        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.contact.errors.needs}</span>
                        </p>
                      )}
                    </fieldset>
                  )}

                  {/* STEP 4: Project Budget */}
                  {step === 4 && (
                    <fieldset className="mt-6">
                      <legend className="text-sm font-medium text-[#090B0F]/75">
                        {t.contact.fields.budgetLegend}{' '}
                        <span aria-hidden="true" className="text-[#A6854B]">*</span>
                      </legend>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {BUDGET_ORDER.map((b) => {
                          const selected = values.budget === b;
                          return (
                            <label
                              key={b}
                              className={`flex min-h-[52px] cursor-pointer items-center justify-between border px-4 py-3.5 transition-all ${
                                selected
                                  ? 'border-[#090B0F] bg-[#090B0F] text-[#F5F3EF]'
                                  : 'border-[#090B0F]/18 bg-[#F5F3EF]/65 text-[#090B0F] hover:border-[#090B0F]/45'
                              }`}
                            >
                              <span className="flex items-center gap-3">
                                <input
                                  type="radio"
                                  name="budget"
                                  value={b}
                                  checked={selected}
                                  onChange={() => updateField('budget', b)}
                                  className="visually-hidden"
                                />
                                <span className="text-sm font-medium">
                                  {t.contact.budgets[b]}
                                </span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-[#C8A66A] bg-[#C8A66A] text-[#090B0F]'
                                    : 'border-[#090B0F]/30'
                                }`}
                              >
                                {selected && <Check className="h-3 w-3" />}
                              </span>
                            </label>
                          );
                        })}
                      </div>

                      {touched.budget && errors.budget && (
                        <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{t.contact.errors.budget}</span>
                        </p>
                      )}
                    </fieldset>
                  )}

                  {/* STEP 5: Project Summary + Privacy Consent + Submit */}
                  {step === 5 && (
                    <div className="mt-6 space-y-5">
                      {/* Quick Recap Chips */}
                      <div className="flex flex-wrap gap-2 border border-[#090B0F]/10 bg-[#F5F3EF] p-3 text-xs">
                        {values.category && (
                          <span className="border border-[#090B0F]/15 bg-white px-2.5 py-1 font-medium">
                            {t.contact.categories[values.category]}
                          </span>
                        )}
                        {values.needs.map((n) => (
                          <span
                            key={n}
                            className="border border-[#C8A66A]/50 bg-[#C8A66A]/15 px-2.5 py-1 font-medium text-[#090B0F]"
                          >
                            {t.contact.needs[n]}
                          </span>
                        ))}
                        {values.budget && (
                          <span className="border border-[#090B0F]/15 bg-white px-2.5 py-1 font-mono">
                            {t.contact.budgets[values.budget]}
                          </span>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-message"
                          className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                        >
                          {t.contact.fields.messageLabel}{' '}
                          <span aria-hidden="true" className="text-[#A6854B]">*</span>
                        </label>
                        <span
                          id="hint-inquiry-message"
                          className="mt-1 block text-xs text-[#090B0F]/60"
                        >
                          {t.contact.fields.messageHint}
                        </span>
                        <textarea
                          id="inquiry-message"
                          name="message"
                          rows={5}
                          required
                          placeholder={t.contact.fields.messagePlaceholder}
                          value={values.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          onBlur={() => handleBlur('message')}
                          aria-invalid={
                            touched.message && errors.message ? 'true' : 'false'
                          }
                          aria-describedby={
                            touched.message && errors.message
                              ? 'hint-inquiry-message err-inquiry-message'
                              : 'hint-inquiry-message'
                          }
                          className={`mt-2 block w-full border bg-[#F5F3EF]/60 px-4 py-3 text-[#090B0F] placeholder:text-[#090B0F]/38 transition-colors focus:bg-white ${
                            touched.message && errors.message
                              ? 'border-red-700'
                              : 'border-[#090B0F]/20 focus:border-[#090B0F]'
                          }`}
                        />
                        {touched.message && errors.message && (
                          <p
                            id="err-inquiry-message"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.errors.message}</span>
                          </p>
                        )}
                      </div>

                      {/* Privacy Consent Checkbox */}
                      <div>
                        <div className="flex items-start gap-3">
                          <input
                            id="inquiry-privacy"
                            name="privacyConsent"
                            type="checkbox"
                            required
                            checked={values.privacyConsent}
                            onChange={(e) =>
                              updateField('privacyConsent', e.target.checked)
                            }
                            onBlur={() => handleBlur('privacyConsent')}
                            aria-invalid={
                              touched.privacyConsent && errors.privacyConsent
                                ? 'true'
                                : 'false'
                            }
                            className="mt-1 h-4 w-4 shrink-0 accent-[#090B0F] cursor-pointer"
                          />
                          <label
                            htmlFor="inquiry-privacy"
                            className="text-xs leading-relaxed text-[#090B0F]/75 cursor-pointer"
                          >
                            {t.contact.fields.privacyLabelPre}
                            <button
                              type="button"
                              onClick={onOpenPrivacy}
                              className="font-semibold text-[#090B0F] underline decoration-[#C8A66A] underline-offset-2 hover:text-[#A6854B] cursor-pointer"
                            >
                              {t.contact.fields.privacyLinkText}
                            </button>
                            {t.contact.fields.privacyLabelPost}
                          </label>
                        </div>
                        {touched.privacyConsent && errors.privacyConsent && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t.contact.errors.privacyConsent}</span>
                          </p>
                        )}
                      </div>

                      {/* Honest Backend Failure Alert — Never fakes success */}
                      {submitError && (
                        <div
                          role="alert"
                          className="border border-red-800/35 bg-red-50 p-4 text-red-950 space-y-3"
                        >
                          <div className="flex items-start gap-2.5">
                            <AlertCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-800">
                                {t.contact.errors.submissionFailedTitle}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-red-900/85">
                                {submitError === 'rate_limited'
                                  ? t.contact.errors.rateLimitedBody
                                  : t.contact.errors.submissionFailedBody}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2.5 pt-1">
                            <a
                              href={buildWhatsAppUrl(composeDraftSummaryText())}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-[#090B0F] px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#F5F3EF]"
                            >
                              <span>{t.contact.buttons.sendViaWhatsappFallback}</span>
                              <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A66A]" />
                            </a>
                            <a
                              href={`mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
                                `Project Inquiry — ${values.businessName || values.name}`
                              )}&body=${encodeURIComponent(composeDraftSummaryText())}`}
                              className="inline-flex items-center gap-1.5 border border-[#090B0F]/25 bg-white px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#090B0F]"
                            >
                              <span>{t.contact.buttons.sendViaEmailFallback}</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Wizard Navigation Controls */}
                  <div className="mt-8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-[#090B0F]/12 pt-6">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#090B0F]/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#090B0F] transition-colors hover:border-[#090B0F] cursor-pointer"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        <span>{t.contact.buttons.back}</span>
                      </button>
                    ) : (
                      <span className="hidden sm:block" />
                    )}

                    {step < 5 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#090B0F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F3EF] transition-colors hover:bg-[#181C24] cursor-pointer"
                      >
                        <span>{t.contact.buttons.next}</span>
                        <ArrowRight className="h-4 w-4 text-[#C8A66A]" aria-hidden="true" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#C8A66A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#090B0F] transition-colors hover:bg-[#DFC28E] disabled:opacity-60 cursor-pointer"
                      >
                        <span>
                          {submitting
                            ? t.contact.buttons.submitting
                            : t.contact.buttons.submit}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
