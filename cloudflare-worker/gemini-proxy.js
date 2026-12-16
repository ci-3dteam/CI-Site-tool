/**
 * CI-3D TOOLS — Secure Gemini Team Proxy (Cloudflare Worker)
 * -------------------------------------------------------------------------
 * Keeps GEMINI_API_KEY strictly on Cloudflare's server (Environment Secret)
 * so every visitor on https://ci-3dteam.github.io/CI-Site-tool/ can use
 * Gemini Flash chat & AI search without entering an API key.
 *
 * Required Cloudflare Secret:
 *   GEMINI_API_KEY = your Google AI Studio / Gemini API key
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
  'gemini-3.1-flash-lite-preview',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
  'gemini-flash-latest',
];

const ALLOWED_MODEL_RE = /^gemini-[a-z0-9.-]*flash[a-z0-9.-]*$/i;
const BLOCKED_MODEL_RE = /image|veo|tts|audio|live|vision|embedding|robotics|computer-use|native|video|deep-research|thinking/i;
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 20;
const PER_MODEL_TIMEOUT_MS = 4500;
const TOTAL_DEADLINE_MS = 15000;
const DISCOVERY_TIMEOUT_MS = 2500;
const DISCOVERY_TTL_MS = 10 * 60 * 1000;

let cachedDiscovery = { at: 0, models: [] };

function getAllowedOrigins(env) {
  const extra = String(env?.ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

function corsHeaders(origin) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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

function scoreModel(name) {
  let s = 0;
  if (name === 'gemini-flash-lite-latest') s += 1000;
  if (name === 'gemini-flash-latest') s -= 300;
  if (name.includes('lite')) s += 300;
  if (!/preview|exp/i.test(name)) s += 100;
  if (name.includes('latest')) s += 40;
  const ver = parseFloat(name.replace(/^gemini-/i, '')) || 0;
  s += ver * 10;
  return s;
}

async function discoverModels(apiKey, fetchImpl) {
  const now = Date.now();
  if (cachedDiscovery.models.length && now - cachedDiscovery.at < DISCOVERY_TTL_MS) {
    return cachedDiscovery.models;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DISCOVERY_TIMEOUT_MS);
  try {
    const resp = await fetchImpl(`${GEMINI_BASE}?pageSize=100`, {
      method: 'GET',
      headers: { 'x-goog-api-key': apiKey },
      signal: controller.signal,
    });
    if (!resp.ok) return cachedDiscovery.models;
    const data = await resp.json().catch(() => ({}));
    const names = (data?.models || [])
      .filter(m => Array.isArray(m?.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
      .map(m => String(m.name || '').replace(/^models\//, ''))
      .filter(n => ALLOWED_MODEL_RE.test(n) && !BLOCKED_MODEL_RE.test(n));
    const sorted = [...new Set(names)].sort((a, b) => scoreModel(b) - scoreModel(a));
    if (sorted.length) {
      cachedDiscovery = { at: now, models: sorted };
    }
    return sorted;
  } catch {
    return cachedDiscovery.models;
  } finally {
    clearTimeout(timer);
  }
}

function buildModelOrder(requestedModel, discovered = []) {
  const list = [];
  const req = String(requestedModel || '').trim();
  if (req && ALLOWED_MODEL_RE.test(req) && !BLOCKED_MODEL_RE.test(req) && req !== 'gemini-flash-latest') {
    list.push(req);
  }
  for (const m of discovered) {
    if (!list.includes(m)) list.push(m);
  }
  for (const m of MODEL_FALLBACKS) {
    if (!list.includes(m)) list.push(m);
  }
  // Keep gemini-flash-latest at the very end because it frequently hangs
  const nonHanging = list.filter(m => m !== 'gemini-flash-latest');
  const ordered = list.includes('gemini-flash-latest')
    ? [...nonHanging, 'gemini-flash-latest']
    : nonHanging;
  return ordered.slice(0, 6);
}

function buildGeminiPayload(body) {
  const rawMessages = Array.isArray(body?.messages) ? body.messages : [];
  if (!rawMessages.length) {
    const q = String(body?.query || body?.prompt || '').trim();
    if (!q) return null;
    rawMessages.push({ role: 'user', content: q });
  }

  const systemParts = [];
  const merged = [];

  for (const msg of rawMessages.slice(-MAX_MESSAGES)) {
    const roleRaw = String(msg?.role || 'user').toLowerCase();
    const text = String(msg?.content ?? msg?.text ?? '').trim();
    if (!text) continue;
    if (roleRaw === 'system') {
      systemParts.push(text);
    } else {
      const role = (roleRaw === 'assistant' || roleRaw === 'model') ? 'model' : 'user';
      if (merged.length && merged[merged.length - 1].role === role) {
        merged[merged.length - 1].text = (merged[merged.length - 1].text + '\n' + text).slice(0, 12000);
      } else {
        merged.push({ role, text: text.slice(0, 12000) });
      }
    }
  }

  // Gemini requires the conversation to start with a user turn
  while (merged.length && merged[0].role !== 'user') merged.shift();
  if (!merged.length) return null;

  const contents = merged.map(m => ({
    role: m.role,
    parts: [{ text: m.text }],
  }));

  const temperature = typeof body?.temperature === 'number'
    ? Math.min(1.5, Math.max(0, body.temperature))
    : 0.35;
  const maxOutputTokens = typeof body?.max_tokens === 'number'
    ? Math.min(4096, Math.max(32, Math.floor(body.max_tokens)))
    : 2048;

  const systemText = systemParts.join('\n\n').slice(0, 24000);
  const payload = {
    contents,
    generationConfig: { temperature, maxOutputTokens },
  };
  if (systemText) {
    payload.systemInstruction = { parts: [{ text: systemText }] };
  }
  return { payload, systemText };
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

async function callUpstreamGemini(model, payload, apiKey, fetchImpl, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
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
  } catch {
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

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health' || url.pathname === '/models')) {
      const apiKey = sanitizeKey(env?.GEMINI_API_KEY);
      const out = {
        ok: true,
        service: 'ci3d-gemini-proxy',
        configured: Boolean(apiKey),
      };
      if (apiKey && (url.pathname === '/models' || url.searchParams.get('models') === '1')) {
        out.models = await discoverModels(apiKey, fetchImpl);
      }
      return jsonResponse(out, 200, originAllowed ? origin : '');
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

    const built = buildGeminiPayload(body);
    if (!built) {
      return jsonResponse({ error: { message: 'Missing messages or query' } }, 400, origin);
    }
    const { payload: basePayload, systemText } = built;

    const deadline = Date.now() + TOTAL_DEADLINE_MS;
    const discovered = await discoverModels(apiKey, fetchImpl);
    const models = buildModelOrder(body?.model, discovered);

    let lastStatus = 503;
    let lastMsg = 'Unable to reach Gemini right now';
    const tried = [];

    for (const model of models) {
      const remaining = deadline - Date.now();
      if (remaining < 1000) break;
      const timeoutMs = Math.min(PER_MODEL_TIMEOUT_MS, remaining);

      let res = await callUpstreamGemini(model, basePayload, apiKey, fetchImpl, timeoutMs);

      // If a model rejects systemInstruction with 400, fold system text into first user turn and retry once
      if (!res.ok && res.status === 400 && systemText && /system_?instruction/i.test(res.data?.error?.message || '')) {
        const altPayload = {
          contents: basePayload.contents.map((c, idx) =>
            idx === 0
              ? { role: c.role, parts: [{ text: `${systemText}\n\n${c.parts[0].text}` }] }
              : c
          ),
          generationConfig: basePayload.generationConfig,
        };
        const retryRemaining = deadline - Date.now();
        if (retryRemaining >= 1000) {
          res = await callUpstreamGemini(model, altPayload, apiKey, fetchImpl, Math.min(PER_MODEL_TIMEOUT_MS, retryRemaining));
        }
      }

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
        tried.push({ model, status: 502 });
        lastStatus = 502;
        lastMsg = 'Empty model response';
        continue;
      }

      const errMsg = res.data?.error?.message || `HTTP ${res.status}`;
      tried.push({ model, status: res.status });

      // Stop immediately only on true auth/key errors
      if (res.status === 401 || res.status === 403 || (res.status === 400 && /api.?key|permission|invalid.?credential/i.test(errMsg))) {
        return jsonResponse({ error: { message: errMsg }, tried }, res.status, origin);
      }

      // Prefer reporting transient overload (429/503/408) over a 404/400 from an older fallback
      if (
        !tried.length ||
        [429, 503, 502, 500, 408].includes(res.status) ||
        ![429, 503, 502, 500, 408].includes(lastStatus)
      ) {
        lastStatus = res.status;
        lastMsg = errMsg;
      }
    }

    return jsonResponse({ error: { message: lastMsg }, tried }, lastStatus, origin);
  },
};
