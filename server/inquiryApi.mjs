import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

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

/** Simple sliding-window rate limiter per IP */
const rateWindow = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 12;

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (rateWindow.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    return false;
  }
  timestamps.push(now);
  rateWindow.set(ip, timestamps);
  return true;
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(body);
}

function readJsonBody(req, maxBytes = 65536) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sanitizeText(val, maxLen) {
  if (typeof val !== 'string') return '';
  return val.replace(/\0/g, '').trim().slice(0, maxLen);
}

function validateInquiryPayload(raw) {
  const errors = {};

  const name = sanitizeText(raw.name, 120);
  const businessName = sanitizeText(raw.businessName, 140);
  const email = sanitizeText(raw.email, 180);
  const phone = sanitizeText(raw.phone, 40);
  const category = sanitizeText(raw.category, 40);
  const budget = sanitizeText(raw.budget, 40);
  const message = sanitizeText(raw.message, 3000);
  const locale = raw.locale === 'fr' ? 'fr' : raw.locale === 'es' ? 'es' : 'en';
  const privacyConsent = raw.privacyConsent === true;
  const honeypot = sanitizeText(raw.companyWebsite, 120);

  const needs = Array.isArray(raw.needs)
    ? raw.needs
        .filter((item) => typeof item === 'string' && VALID_NEEDS.has(item))
        .slice(0, 6)
    : [];

  if (name.length < 2) errors.name = 'REQUIRED_NAME';
  if (businessName.length < 2) errors.businessName = 'REQUIRED_BUSINESS';
  if (!EMAIL_RE.test(email)) errors.email = 'INVALID_EMAIL';
  if (!PHONE_RE.test(phone)) errors.phone = 'INVALID_PHONE';
  if (!VALID_CATEGORIES.has(category)) errors.category = 'INVALID_CATEGORY';
  if (needs.length === 0) errors.needs = 'REQUIRED_NEEDS';
  if (!VALID_BUDGETS.has(budget)) errors.budget = 'INVALID_BUDGET';
  if (message.length < 15) errors.message = 'MESSAGE_TOO_SHORT';
  if (!privacyConsent) errors.privacyConsent = 'CONSENT_REQUIRED';

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: honeypot.length > 0,
    errors,
    data: {
      name,
      businessName,
      email,
      phone,
      category,
      needs,
      budget,
      message,
      locale,
      privacyConsent,
    },
  };
}

async function persistInquiry(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing = [];
  try {
    const content = await fs.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) existing = parsed;
  } catch (err) {
    if (err && err.code !== 'ENOENT') {
      throw err;
    }
  }

  existing.push(record);
  const tmpFile = `${INQUIRIES_FILE}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
  await fs.rename(tmpFile, INQUIRIES_FILE);
}

async function forwardNotifications(record) {
  const deliveries = ['local_store'];

  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
  if (webhookUrl) {
    const resp = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    if (!resp.ok) {
      throw new Error(`WEBHOOK_FAILED_${resp.status}`);
    }
    deliveries.push('webhook');
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const notifyEmail = process.env.STUDIO_EMAIL || 'mohamedsaadbouazer@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Veyora Digital <onboarding@resend.dev>';
  if (resendApiKey) {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [notifyEmail],
        reply_to: record.email,
        subject: `[VEYORA INQUIRY ${record.id}] ${record.businessName} — ${record.name}`,
        text: [
          `Reference: ${record.id}`,
          `Submitted: ${record.createdAt}`,
          `Language: ${record.locale.toUpperCase()}`,
          '',
          `Name: ${record.name}`,
          `Business: ${record.businessName}`,
          `Email: ${record.email}`,
          `Phone / WhatsApp: ${record.phone}`,
          `Category: ${record.category}`,
          `Needs: ${record.needs.join(', ')}`,
          `Budget: ${record.budget}`,
          '',
          'Project Summary:',
          record.message,
        ].join('\n'),
      }),
    });
    if (!resp.ok) {
      throw new Error(`EMAIL_DELIVERY_FAILED_${resp.status}`);
    }
    deliveries.push('resend_email');
  }

  return deliveries;
}

export async function handleApiRequest(req, res) {
  const url = new URL(req.url || '/', 'http://localhost');

  if (url.pathname === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'veyora-digital-api',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  if (url.pathname === '/api/inquiries') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      sendJson(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED' });
      return;
    }

    const forwarded = req.headers['x-forwarded-for'];
    const clientIp =
      (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : null) ||
      req.socket?.remoteAddress ||
      'unknown';

    if (!checkRateLimit(clientIp)) {
      sendJson(res, 429, {
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests. Please try again shortly or reach out via WhatsApp.',
      });
      return;
    }

    let rawBody;
    try {
      rawBody = await readJsonBody(req);
    } catch (err) {
      const code = err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
      sendJson(res, code, { ok: false, code: 'INVALID_PAYLOAD' });
      return;
    }

    // Optional fault simulation header so automated QA tests can verify non-fake error states
    if (req.headers['x-simulate-failure'] === 'true') {
      sendJson(res, 503, {
        ok: false,
        code: 'SERVICE_UNAVAILABLE',
        message: 'Inquiry transmission service temporarily unavailable.',
      });
      return;
    }

    const validation = validateInquiryPayload(rawBody);
    if (validation.isSpam) {
      sendJson(res, 422, { ok: false, code: 'SPAM_REJECTED' });
      return;
    }

    if (!validation.isValid) {
      sendJson(res, 422, {
        ok: false,
        code: 'VALIDATION_ERROR',
        errors: validation.errors,
      });
      return;
    }

    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    const year = new Date().getUTCFullYear();
    const record = {
      id: `VYR-${year}-${suffix}`,
      createdAt: new Date().toISOString(),
      ...validation.data,
    };

    try {
      await persistInquiry(record);
      const deliveries = await forwardNotifications(record);
      sendJson(res, 201, {
        ok: true,
        inquiryId: record.id,
        createdAt: record.createdAt,
        deliveries,
      });
    } catch (err) {
      console.error('[VEYORA API] Failed to persist/transmit inquiry:', err);
      sendJson(res, 500, {
        ok: false,
        code: 'SUBMISSION_FAILED',
        message: 'Unable to save your inquiry at this moment.',
      });
    }
    return;
  }

  sendJson(res, 404, { ok: false, code: 'NOT_FOUND' });
}
