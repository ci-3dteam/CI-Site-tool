/**
 * CI-3D TOOLS — Secure Gemini Team Proxy (Cloudflare Worker)
 * -------------------------------------------------------------------------
 * Keeps GEMINI_API_KEY strictly on Cloudflare's server (Environment Secret)
 * so every visitor on https://ci-3dteam.github.io/CI-Site-tool/ can use
 * Gemini Flash chat & AI search without entering an API key.
 *
 * Required Cloudflare Secret:
 *   GEMINI_API_KEY = your Google AI Studio key (AIza...)
 *
 * Optional Cloudflare Variable:
 *   ALLOWED_ORIGINS = comma-separated origins (defaults below)
 */

const DEFAULT_ALLOWED_ORIGINS = [
  'https://ci-3dteam.github.io',
  'http://localhost:8765',
  'http://127.0.0.1:8765',
];

const MODEL_FALLBACKS = [
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
  'gemini-flash-latest',
];

const ALLOWED_MODEL_RE = /^gemini-[a-z0-9.-]*flash[a-z0-9.-]*$/i;
const BLOCKED_MODEL_RE = /image|veo|tts|audio|live|vision|embedding|robotics|computer-use|native|video|deep-research/i;
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 20;
const PER_MODEL_TIMEOUT_MS = 6500;

function getAllowedOrigins(env) {
  const extra = String(env?.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
  if (origin) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

function jsonResponse(payload, status, origin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...corsHeaders(origin),
    },
  });
}

function sanitizeKey(raw) {
  return String(raw || '')
    .trim()
    .replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*=\s*/i, '')
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/[\r\n\t]+/g, '')
    .trim();
}

function buildModelOrder(requestedModel) {
  const list = [];
  const req = String(requestedModel || '').trim();
  if (req && ALLOWED_MODEL_RE.test(req) && !BLOCKED_MODEL_RE.test(req)) {
    list.push(req);
  }
  for (const m of MODEL_FALLBACKS) {
    if (!list.includes(m)) list.push(m);
  }
  return list.slice(0, 3);
}

function buildGeminiPayload(body) {
  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  if (!rawMessages.length) {
    const q = String(body?.query || body?.prompt || '').trim();
    if (!q) return null;
    rawMessages.push({ role: 'user', content: q });
  }

  const systemParts = [];
  const contents = [];

  for (const msg of rawMessages.slice(-MAX_MESSAGES)) {
    const role = String(msg?.role || 'user').toLowerCase();
    const text = String(msg?.content ?? msg?.text ?? '').trim();
    if (!text) continue;
    if (role === 'system') {
      systemParts.push(text);
    } else {
      contents.push({
        role: role === 'assistant' || role === 'model' ? 'model' : 'user',
        parts: [{ text: text.slice(0, 12000) }],
      });
    }
  }

  if (!contents.length) return null;

  const temperature = typeof body?.temperature === 'number'
    ? Math.min(1.5, Math.max(0, body.temperature))
    : 0.35;
  const maxOutputTokens = typeof body?.max_tokens === 'number'
    ? Math.min(4096, Math.max(32, Math.floor(body.max_tokens)))
    : 2048;

  const payload = {
    contents,
    generationConfig: { temperature, maxOutputTokens },
  };
  if (systemParts.length) {
    payload.systemInstruction = { parts: [{ text: systemParts.join('\n\n').slice(0, 24000) }] };
  }
  return payload;
}

function extractGeminiText(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return '';
  return parts
    .filter(p => p && !p.thought && typeof p.text === 'string')
    .map(p => p.text)
    .join('\n')
    .trim();
}

async function callUpstreamGemini(model, payload, apiKey, fetchImpl) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PER_MODEL_TIMEOUT_MS);
  try {
    const resp = await fetchImpl(
      `${GEMINI_BASE}/${encodeURIComponent(model)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );
    const raw = await resp.text();
    let data = {};
    try { data = JSON.parse(raw) || {}; } catch {}
    return { ok: resp.ok, status: resp.status, data };
  } catch (err) {
    if (controller.signal.aborted) {
      return { ok: false, status: 408, data: { error: { message: 'Upstream Gemini timeout' } } };
    }
    return { ok: false, status: 502, data: { error: { message: 'Upstream network error' } } };
  } finally {
    clearTimeout(timer);
  }
}

export default {
  async fetch(request, env, ctx) {
    const fetchImpl = (env && typeof env.__fetch === 'function') ? env.__fetch : fetch;
    const url = new URL(request.url);
    const origin = (request.headers.get('Origin') || '').replace(/\/+$/, '');
    const allowedOrigins = getAllowedOrigins(env);
    const originAllowed = !origin || allowedOrigins.has(origin);

    if (request.method === 'OPTIONS') {
      if (origin && !originAllowed) {
        return jsonResponse({ error: { message: 'Origin not allowed' } }, 403, '');
      }
      return new Response(null, { status: 204, headers: corsHeaders(origin || '') });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse({
        ok: true,
        service: 'ci3d-gemini-proxy',
        configured: Boolean(sanitizeKey(env?.GEMINI_API_KEY)),
      }, 200, originAllowed ? origin : '');
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: { message: 'Method not allowed' } }, 405, originAllowed ? origin : '');
    }

    if (!origin || !allowedOrigins.has(origin)) {
      return jsonResponse({ error: { message: 'Origin not allowed' } }, 403, '');
    }

    const apiKey = sanitizeKey(env?.GEMINI_API_KEY);
    if (!apiKey) {
      return jsonResponse({ error: { message: 'GEMINI_API_KEY secret is not configured on Worker' } }, 500, origin);
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ error: { message: 'Request payload too large' } }, 413, origin);
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: { message: 'Invalid JSON body' } }, 400, origin);
    }

    const geminiPayload = buildGeminiPayload(body);
    if (!geminiPayload) {
      return jsonResponse({ error: { message: 'Missing messages or query' } }, 400, origin);
    }

    const models = buildModelOrder(body?.model);
    let lastStatus = 503;
    let lastMsg = 'Unable to reach Gemini right now';

    for (const model of models) {
      const res = await callUpstreamGemini(model, geminiPayload, apiKey, fetchImpl);
      if (res.ok) {
        const text = extractGeminiText(res.data);
        if (text) {
          return jsonResponse({
            text,
            model,
            choices: [{ index: 0, message: { role: 'assistant', content: text } }],
          }, 200, origin);
        }
        if (res.data?.promptFeedback?.blockReason || res.data?.candidates?.[0]?.finishReason === 'SAFETY') {
          return jsonResponse({ error: { message: 'Response blocked by safety filters' } }, 422, origin);
        }
        lastStatus = 502;
        lastMsg = 'Empty model response';
        continue;
      }

      lastStatus = res.status;
      lastMsg = res.data?.error?.message || `HTTP ${res.status}`;

      // Stop immediately on auth/key errors; retry next model on 404/408/429/5xx
      if (res.status === 401 || res.status === 403 || (res.status === 400 && /api.?key|permission/i.test(lastMsg))) {
        return jsonResponse({ error: { message: lastMsg } }, res.status, origin);
      }
      if (![404, 408, 429, 500, 502, 503, 504].includes(res.status)) {
        return jsonResponse({ error: { message: lastMsg } }, res.status, origin);
      }
    }

    return jsonResponse({ error: { message: lastMsg } }, lastStatus, origin);
  },
};