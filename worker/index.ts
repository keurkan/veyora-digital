const VALID_CATEGORIES = new Set([
  'hospitality',
  'restaurant',
  'beauty',
  'healthcare',
  'realestate',
  'automotive',
  'education',
  'other',
]);

const VALID_NEEDS = new Set([
  'website',
  'booking',
  'catalog',
  'platform',
  'optimization',
  'custom',
]);

const VALID_BUDGETS = new Set([
  'under-3k',
  '3k-6k',
  '6k-10k',
  '10k-20k',
  'above-20k',
  'unsure',
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d][\d\s().-]{5,38}$/;
const MAX_BODY_BYTES = 65536;

function jsonResponse(status: number, payload: Record<string, unknown>, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\0/g, '').trim().slice(0, maxLen);
}

function generateInquiryId(): string {
  const bytes = new Uint8Array(2);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  const year = new Date().getUTCFullYear();
  return `VYR-${year}-${hex}`;
}

async function hashClientIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(`veyora-salt:${ip}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest).slice(0, 12), (b) =>
    b.toString(16).padStart(2, '0')
  ).join('');
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/health' && request.method === 'GET') {
      return jsonResponse(200, {
        ok: true,
        service: 'veyora-digital-edge-api',
        timestamp: new Date().toISOString(),
      });
    }

    if (url.pathname === '/api/inquiries') {
      if (request.method !== 'POST') {
        return jsonResponse(
          405,
          { ok: false, code: 'METHOD_NOT_ALLOWED' },
          { Allow: 'POST' }
        );
      }

      const contentLength = Number(request.headers.get('content-length') || '0');
      if (contentLength > MAX_BODY_BYTES) {
        return jsonResponse(413, { ok: false, code: 'PAYLOAD_TOO_LARGE' });
      }

      let rawBody: Record<string, unknown>;
      try {
        const rawText = await request.text();
        if (rawText.length > MAX_BODY_BYTES) {
          return jsonResponse(413, { ok: false, code: 'PAYLOAD_TOO_LARGE' });
        }
        rawBody = (rawText ? JSON.parse(rawText) : {}) as Record<string, unknown>;
      } catch {
        return jsonResponse(400, { ok: false, code: 'INVALID_JSON' });
      }

      if (request.headers.get('x-simulate-failure') === 'true') {
        return jsonResponse(503, {
          ok: false,
          code: 'SERVICE_UNAVAILABLE',
          message: 'Inquiry transmission service temporarily unavailable.',
        });
      }

      const honeypot = sanitizeText(rawBody.companyWebsite, 120);
      if (honeypot.length > 0) {
        return jsonResponse(422, { ok: false, code: 'SPAM_REJECTED' });
      }

      const name = sanitizeText(rawBody.name, 120);
      const businessName = sanitizeText(rawBody.businessName, 140);
      const email = sanitizeText(rawBody.email, 180);
      const phone = sanitizeText(rawBody.phone, 40);
      const category = sanitizeText(rawBody.category, 40);
      const budget = sanitizeText(rawBody.budget, 40);
      const message = sanitizeText(rawBody.message, 3000);
      const locale =
        rawBody.locale === 'fr' ? 'fr' : rawBody.locale === 'es' ? 'es' : 'en';
      const privacyConsent = rawBody.privacyConsent === true;
      const needs = Array.isArray(rawBody.needs)
        ? rawBody.needs
            .filter((item): item is string => typeof item === 'string' && VALID_NEEDS.has(item))
            .slice(0, 6)
        : [];

      const errors: Record<string, string> = {};
      if (name.length < 2) errors.name = 'REQUIRED_NAME';
      if (businessName.length < 2) errors.businessName = 'REQUIRED_BUSINESS';
      if (!EMAIL_RE.test(email)) errors.email = 'INVALID_EMAIL';
      if (!PHONE_RE.test(phone)) errors.phone = 'INVALID_PHONE';
      if (!VALID_CATEGORIES.has(category)) errors.category = 'INVALID_CATEGORY';
      if (needs.length === 0) errors.needs = 'REQUIRED_NEEDS';
      if (!VALID_BUDGETS.has(budget)) errors.budget = 'INVALID_BUDGET';
      if (message.length < 15) errors.message = 'MESSAGE_TOO_SHORT';
      if (!privacyConsent) errors.privacyConsent = 'CONSENT_REQUIRED';

      if (Object.keys(errors).length > 0) {
        return jsonResponse(422, {
          ok: false,
          code: 'VALIDATION_ERROR',
          errors,
        });
      }

      const clientIp = request.headers.get('cf-connecting-ip') || '0.0.0.0';
      const ipHash = await hashClientIp(clientIp);
      const windowStart = new Date(Date.now() - 15 * 60 * 1000).toISOString();

      try {
        const recent = await env.DB.prepare(
          'SELECT COUNT(*) as total FROM inquiries WHERE ip_hash = ?1 AND created_at > ?2'
        )
          .bind(ipHash, windowStart)
          .first<{ total: number }>();

        if ((recent?.total ?? 0) >= 12) {
          console.log(
            JSON.stringify({
              level: 'warn',
              event: 'inquiry_rate_limited',
              ipHash,
            })
          );
          return jsonResponse(429, {
            ok: false,
            code: 'RATE_LIMITED',
          });
        }

        const inquiryId = generateInquiryId();
        const createdAt = new Date().toISOString();

        await env.DB.prepare(
          `INSERT INTO inquiries (
            id, created_at, name, business_name, email, phone,
            category, needs_json, budget, message, locale, privacy_consent, ip_hash
          ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)`
        )
          .bind(
            inquiryId,
            createdAt,
            name,
            businessName,
            email,
            phone,
            category,
            JSON.stringify(needs),
            budget,
            message,
            locale,
            1,
            ipHash
          )
          .run();

        console.log(
          JSON.stringify({
            level: 'info',
            event: 'inquiry_saved',
            inquiryId,
            category,
            locale,
          })
        );

        return jsonResponse(201, {
          ok: true,
          inquiryId,
          createdAt,
          deliveries: ['cloudflare_d1'],
        });
      } catch (err) {
        console.error(
          JSON.stringify({
            level: 'error',
            event: 'inquiry_save_failed',
            error: err instanceof Error ? err.message : String(err),
          })
        );
        return jsonResponse(500, {
          ok: false,
          code: 'SUBMISSION_FAILED',
          message: 'Unable to save your inquiry at this moment.',
        });
      }
    }

    return jsonResponse(404, { ok: false, code: 'NOT_FOUND' });
  },
} satisfies ExportedHandler<Env>;
