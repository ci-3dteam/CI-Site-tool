/**
 * CI-3D TOOLS — Secure Team Proxy (Cloudflare Worker)
 * -------------------------------------------------------------------------
 * 1) Gemini AI Proxy:
 *    Keeps GEMINI_API_KEY strictly on Cloudflare's server (Environment Secret)
 *    so every visitor on https://ci-3dteam.github.io/CI-Site-tool/ can use
 *    Gemini Flash chat & AI search without entering an API key.
 *
 * 2) Admin Team Publish Proxy:
 *    Keeps GITHUB_TOKEN strictly on Cloudflare's server (Environment Secret)
 *    so every Admin can log in with the Admin password, sync latest data,
 *    restore 1 previous version, and Publish updates directly without
 *    entering a personal GitHub Token on every browser/device.
 *
 * Required Cloudflare Secrets:
 *   GEMINI_API_KEY = Google AI Studio / Gemini API key
 *   GITHUB_TOKEN   = GitHub Fine-grained PAT (ci-3dteam/CI-Site-tool, Contents: Read and write)
 *
 * Optional Cloudflare Variables / Secrets:
 *   ALLOWED_ORIGINS     = comma-separated extra origins
 *   ADMIN_PASSWORD      = optional override plaintext Level-1 System Admin password (Secret)
 *   ADMIN_PASS_SHA256   = optional SHA-256 of "ci3d-admin-v1:<password>" for Level-1 System Admin
 *   EDITOR_PASSWORD     = optional override plaintext Level-2 Product Admin password (Secret)
 *   EDITOR_PASS_SHA256  = optional SHA-256 of "ci3d-admin-v1:<password>" for Level-2 Product Admin
 *   ADMIN_SESSION_SECRET = optional HMAC secret for Admin sessions
 *   GITHUB_OWNER        = default "ci-3dteam"
 *   GITHUB_REPO         = default "CI-Site-tool"
 *   GITHUB_BRANCH       = default "main"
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
const MAX_ADMIN_BODY_BYTES = 4 * 1024 * 1024;
const MAX_MESSAGES = 20;
const PER_MODEL_TIMEOUT_MS = 4500;
const TOTAL_DEADLINE_MS = 15000;
const DISCOVERY_TIMEOUT_MS = 2500;
const DISCOVERY_TTL_MS = 10 * 60 * 1000;

const DEFAULT_ADMIN_SHA256 = '2a9ae45cf52934deb26f6d11375a61ba5fd159749b257e71fc8ff2e81399ebd5';
const DEFAULT_EDITOR_SHA256 = '221c3e40d5ef4b71b25f96d8fb2954269dbea4ce9cb008bae60ff462e7ca53c4';
const DEFAULT_GH_OWNER = 'ci-3dteam';
const DEFAULT_GH_REPO = 'CI-Site-tool';
const DEFAULT_GH_BRANCH = 'main';
const ADMIN_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const ALLOWED_PUBLISH_FILES = new Set([
  'cms-overrides.js',
  'api/knowledge.json',
  'api/ci3d-knowledge-base.md',
  'api/ci3d-knowledge-base.txt',
]);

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
    'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Session, X-Admin-Pass',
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
    .replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY|GITHUB_TOKEN|GH_TOKEN)\s*=\s*/i, '')
    .replace(/^["'`]+|["'`]+$/g, '')
    .replace(/[\r\n\t]+/g, '')
    .trim();
}

function getRepoConfig(env) {
  const owner = String(env?.GITHUB_OWNER || DEFAULT_GH_OWNER).trim();
  const repo = String(env?.GITHUB_REPO || DEFAULT_GH_REPO).trim();
  const branch = String(env?.GITHUB_BRANCH || DEFAULT_GH_BRANCH).trim();
  return { owner, repo, branch };
}

function constantTimeEqual(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  const len = Math.max(sa.length, sb.length);
  let diff = sa.length ^ sb.length;
  for (let i = 0; i < len; i++) {
    diff |= (sa.charCodeAt(i) || 0) ^ (sb.charCodeAt(i) || 0);
  }
  return diff === 0;
}

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text || '')));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function toBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const padded = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const bin = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function decodeBase64Utf8(b64) {
  const clean = String(b64 || '').replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
}

async function matchTierPassword(pass, saltedHash, plainOverride, hashOverride, defaultHash) {
  const overridePlain = sanitizeKey(plainOverride);
  if (overridePlain) {
    const [hIn, hExp] = await Promise.all([sha256Hex(pass), sha256Hex(overridePlain)]);
    if (constantTimeEqual(hIn, hExp)) return true;
  }
  const expectedHash = String(hashOverride || defaultHash).trim().toLowerCase();
  if (!expectedHash) return false;
  return constantTimeEqual(saltedHash, expectedHash);
}

async function verifyAdminPassword(rawPassword, env) {
  const pass = String(rawPassword || '').trim();
  if (!pass) return null;
  const saltedHash = await sha256Hex('ci3d-admin-v1:' + pass);
  if (await matchTierPassword(pass, saltedHash, env?.ADMIN_PASSWORD, env?.ADMIN_PASS_SHA256, DEFAULT_ADMIN_SHA256)) {
    return 'admin';
  }
  if (await matchTierPassword(pass, saltedHash, env?.EDITOR_PASSWORD, env?.EDITOR_PASS_SHA256, DEFAULT_EDITOR_SHA256)) {
    return 'editor';
  }
  return null;
}

async function getHmacKey(env) {
  const seed = sanitizeKey(env?.ADMIN_SESSION_SECRET) || sanitizeKey(env?.GITHUB_TOKEN) || sanitizeKey(env?.GEMINI_API_KEY);
  if (!seed) return null;
  const raw = new TextEncoder().encode(seed + '|ci3d-admin-session-v1');
  return crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

async function signAdminSession(env, role = 'admin') {
  const key = await getHmacKey(env);
  if (!key) return null;
  const normalizedRole = role === 'editor' ? 'editor' : 'admin';
  const now = Date.now();
  const expiresAt = now + ADMIN_SESSION_TTL_MS;
  const payloadBytes = new TextEncoder().encode(
    JSON.stringify({ sub: 'ci3d-admin', role: normalizedRole, iat: now, exp: expiresAt })
  );
  const payloadB64 = toBase64Url(payloadBytes);
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sigBuf));
  return { token: `${payloadB64}.${sigB64}`, role: normalizedRole, expiresAt };
}

async function verifyAdminSession(token, env) {
  const raw = String(token || '').trim();
  const dot = raw.indexOf('.');
  if (dot <= 0 || dot === raw.length - 1) return null;
  const key = await getHmacKey(env);
  if (!key) return null;
  const payloadB64 = raw.slice(0, dot);
  const sigB64 = raw.slice(dot + 1);
  try {
    const sigBytes = fromBase64Url(sigB64);
    const valid = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payloadB64));
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder('utf-8').decode(fromBase64Url(payloadB64)));
    if (payload?.sub !== 'ci3d-admin' || typeof payload?.exp !== 'number' || payload.exp <= Date.now()) {
      return null;
    }
    const role = payload?.role === 'editor' ? 'editor' : 'admin';
    return { role };
  } catch {
    return null;
  }
}

async function authorizeAdminRequest(request, env) {
  const sessionToken = request.headers.get('X-Admin-Session') || '';
  if (sessionToken) {
    const sess = await verifyAdminSession(sessionToken, env);
    if (sess) return sess;
  }
  const passHeader = request.headers.get('X-Admin-Pass') || '';
  if (passHeader) {
    const role = await verifyAdminPassword(passHeader, env);
    if (role) return { role };
  }
  return null;
}

function serializeOverridesJs(overridesObj, originalSrc) {
  const firstLine = String(originalSrc || '').split(/\r?\n/, 1)[0] || '';
  const header = firstLine.startsWith('//')
    ? firstLine
    : `// CI-3D TOOLS — Permanent Admin Overrides (Published ${new Date().toISOString()})`;
  return `${header}\nwindow.CI3D_ADMIN_OVERRIDES = ${JSON.stringify(overridesObj, null, 2)};\n`;
}

function mergeEditorOverrides(liveOverrides, proposedOverrides) {
  const base = (liveOverrides && typeof liveOverrides === 'object' && !Array.isArray(liveOverrides))
    ? { ...liveOverrides }
    : {};
  return {
    ...base,
    products: proposedOverrides.products,
  };
}

function parseOverridesJs(src) {
  const text = String(src || '');
  const match = text.match(/window\.CI3D_ADMIN_OVERRIDES\s*=\s*(\{[\s\S]*\})\s*;?\s*$/);
  if (!match && /window\.CI3D_ADMIN_OVERRIDES\s*=\s*window\.CI3D_ADMIN_OVERRIDES\s*\|\|\s*null;\s*$/.test(text)) {
    return { products: {} };
  }
  const value = match ? JSON.parse(match[1]) : null;
  if (!value?.products || typeof value.products !== 'object' || Array.isArray(value.products)) {
    throw new Error('รูปแบบข้อมูล cms-overrides.js ไม่ถูกต้อง');
  }
  return value;
}

const sameData = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function ghApiFetch(ghToken, apiPath, options, fetchImpl) {
  const method = options?.method || 'GET';
  const url = new URL('https://api.github.com' + apiPath);
  if (method === 'GET') url.searchParams.set('_', String(Date.now()));
  const headers = {
    'Accept': 'application/vnd.github+json',
    'Authorization': `Bearer ${ghToken}`,
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'CI3D-Team-Proxy/1.0',
  };
  if (options?.body) headers['Content-Type'] = 'application/json';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);
  let resp, data;
  try {
    resp = await fetchImpl(url.href, {
      method,
      headers,
      body: options?.body,
      signal: controller.signal,
    });
    data = await resp.json().catch(() => null);
  } catch {
    throw Object.assign(new Error('เชื่อมต่อ GitHub ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'), { status: 502, network: true });
  } finally {
    clearTimeout(timer);
  }
  if (resp.ok && data) return data;
  const status = resp.status;
  const msg = data?.message || '';
  let reason = `GitHub ตอบกลับ ${status} กรุณาตรวจสถานะการเชื่อมต่อ`;
  if (status === 401) reason = 'GITHUB_TOKEN บนตัวกลางไม่ถูกต้องหรือหมดอายุ กรุณาอัปเดต Secret บน Cloudflare';
  else if (status === 403) reason = /rate limit|abuse/i.test(msg)
    ? 'GitHub จำกัดจำนวนคำขอชั่วคราว กรุณารอสักครู่แล้วลองใหม่'
    : 'GITHUB_TOKEN บนตัวกลางไม่มีสิทธิ์เขียนคลัง (ต้องเปิด Contents: Read and write)';
  else if (status === 404) reason = 'ไม่พบคลัง สาขา หรือไฟล์บน GitHub';
  else if (status === 409 || status === 422) reason = `GitHub ไม่รับการเปลี่ยนแปลง กรุณาดึงข้อมูลล่าสุดแล้วลองใหม่ (${status})`;
  throw Object.assign(new Error(reason), { status });
}

async function readGitRevision(repoCfg, ghToken, fetchImpl) {
  const root = `/repos/${repoCfg.owner}/${repoCfg.repo}`;
  const branchEnc = repoCfg.branch.split('/').map(encodeURIComponent).join('/');
  const ref = await ghApiFetch(ghToken, `${root}/git/ref/heads/${branchEnc}`, {}, fetchImpl);
  const sha = ref.object.sha;
  const commit = await ghApiFetch(ghToken, `${root}/git/commits/${sha}`, {}, fetchImpl);
  return { sha, tree: commit.tree.sha, branchEnc, root };
}

async function readGitOverridesAt(repoCfg, sha, ghToken, fetchImpl) {
  const root = `/repos/${repoCfg.owner}/${repoCfg.repo}`;
  const file = await ghApiFetch(ghToken, `${root}/contents/cms-overrides.js?ref=${encodeURIComponent(sha)}`, {}, fetchImpl);
  const src = decodeBase64Utf8(file.content || '');
  return { overrides: parseOverridesJs(src), fileSha: file.sha || '' };
}

async function handleAdminRoute(request, url, env, fetchImpl, origin) {
  const ghToken = sanitizeKey(env?.GITHUB_TOKEN);
  const repoCfg = getRepoConfig(env);
  const repoLabel = `${repoCfg.owner}/${repoCfg.repo}`;

  if (request.method === 'GET' && url.pathname === '/admin/status') {
    return jsonResponse({
      ok: true,
      publishConfigured: Boolean(ghToken),
      repo: repoLabel,
      branch: repoCfg.branch,
    }, 200, origin);
  }

  if (request.method === 'POST' && url.pathname === '/admin/auth') {
    let body = {};
    try {
      const text = await request.text();
      if (text.length > 4096) return jsonResponse({ error: { message: 'Request payload too large' } }, 413, origin);
      body = text ? JSON.parse(text) : {};
    } catch {
      return jsonResponse({ error: { message: 'Invalid JSON body' } }, 400, origin);
    }
    const rawPass = body?.password ?? request.headers.get('X-Admin-Pass') ?? '';
    const role = await verifyAdminPassword(rawPass, env);
    if (!role) {
      return jsonResponse({ error: { message: 'รหัสผ่าน Admin ไม่ถูกต้อง' } }, 401, origin);
    }
    const session = await signAdminSession(env, role);
    if (!session) {
      return jsonResponse({ error: { message: 'Worker secret is not configured' } }, 500, origin);
    }
    return jsonResponse({
      ok: true,
      role: session.role,
      token: session.token,
      expiresAt: session.expiresAt,
      publishConfigured: Boolean(ghToken),
      repo: repoLabel,
      branch: repoCfg.branch,
    }, 200, origin);
  }

  // All remaining /admin/* routes require authenticated Admin session
  const auth = await authorizeAdminRequest(request, env);
  if (!auth) {
    return jsonResponse({ error: { message: 'เซสชัน Admin หมดอายุหรือไม่ถูกต้อง กรุณาเข้าสู่ระบบใหม่อีกครั้ง' } }, 401, origin);
  }

  if (!ghToken) {
    return jsonResponse({
      error: { message: 'ยังไม่ได้ตั้งค่า GITHUB_TOKEN บน Cloudflare Worker (Team Publish)' },
    }, 503, origin);
  }

  if (request.method === 'GET' && url.pathname === '/admin/live') {
    try {
      const rev = await readGitRevision(repoCfg, ghToken, fetchImpl);
      const { overrides, fileSha } = await readGitOverridesAt(repoCfg, rev.sha, ghToken, fetchImpl);
      const out = {
        ok: true,
        sha: rev.sha,
        tree: rev.tree,
        fileSha,
        repo: repoLabel,
        branch: repoCfg.branch,
        overrides,
      };
      if (url.searchParams.get('previous') === '1') {
        if (auth.role !== 'admin') {
          return jsonResponse({ error: { message: 'สิทธิ์ Product Admin ไม่สามารถกู้คืนเวอร์ชันก่อนหน้าได้' } }, 403, origin);
        }
        const commits = await ghApiFetch(
          ghToken,
          `${rev.root}/commits?path=cms-overrides.js&per_page=1&sha=${encodeURIComponent(rev.sha)}`,
          {},
          fetchImpl
        );
        const parentSha = commits?.[0]?.parents?.[0]?.sha;
        if (!parentSha) {
          return jsonResponse({ error: { message: 'ไม่พบข้อมูลเวอร์ชันก่อนหน้า' } }, 404, origin);
        }
        const prev = await readGitOverridesAt(repoCfg, parentSha, ghToken, fetchImpl);
        out.previousSha = parentSha;
        out.previousOverrides = prev.overrides;
      }
      if (url.searchParams.get('includeKnowledge') === '1') {
        try {
          const kf = await ghApiFetch(
            ghToken,
            `${rev.root}/contents/api/knowledge.json?ref=${encodeURIComponent(rev.sha)}`,
            {},
            fetchImpl
          );
          if (kf?.content) {
            const kj = JSON.parse(decodeBase64Utf8(kf.content));
            if (kj && Array.isArray(kj.products)) out.knowledge = kj;
          }
        } catch {}
      }
      return jsonResponse(out, 200, origin);
    } catch (err) {
      return jsonResponse({ error: { message: err.message || 'ดึงข้อมูลล่าสุดจาก GitHub ไม่สำเร็จ' } }, err.status || 502, origin);
    }
  }

  if (url.pathname === '/admin/rollback') {
    if (auth.role !== 'admin') {
      return jsonResponse({ error: { message: 'สิทธิ์ Product Admin ไม่สามารถสั่ง Rollback ระบบได้' } }, 403, origin);
    }
    return jsonResponse({ error: { message: 'กรุณาใช้ GET /admin/live?previous=1 ร่วมกับ /admin/publish เพื่อกู้คืนเวอร์ชันก่อนหน้า' } }, 405, origin);
  }

  if (request.method === 'POST' && url.pathname === '/admin/publish') {
    const rawBody = await request.text();
    if (rawBody.length > MAX_ADMIN_BODY_BYTES) {
      return jsonResponse({ error: { message: 'ขนาดข้อมูลใหญ่เกินกำหนด (เกิน 4 MB)' } }, 413, origin);
    }
    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: { message: 'Invalid JSON body' } }, 400, origin);
    }

    const rawFiles = Array.isArray(body?.files) ? body.files : [];
    if (!rawFiles.length) {
      return jsonResponse({ error: { message: 'ไม่มีไฟล์สำหรับเผยแพร่' } }, 400, origin);
    }

    const files = [];
    const seenPaths = new Set();
    let overridesContent = null;
    let knowledgeContent = null;

    for (const f of rawFiles) {
      const p = String(f?.path || '').trim();
      if (!ALLOWED_PUBLISH_FILES.has(p) || seenPaths.has(p)) {
        return jsonResponse({ error: { message: `ไม่อนุญาตให้อัปเดตไฟล์: ${p || '(ว่าง)'}` } }, 400, origin);
      }
      if (typeof f?.content !== 'string') {
        return jsonResponse({ error: { message: `เนื้อหาไฟล์ไม่ถูกต้อง: ${p}` } }, 400, origin);
      }
      seenPaths.add(p);
      if (p === 'cms-overrides.js') overridesContent = f.content;
      if (p === 'api/knowledge.json') knowledgeContent = f.content;
      files.push({ path: p, mode: '100644', type: 'blob', content: f.content });
    }

    if (overridesContent === null || knowledgeContent === null) {
      return jsonResponse({ error: { message: 'ต้องส่งทั้ง cms-overrides.js และ api/knowledge.json พร้อมกัน' } }, 400, origin);
    }

    let proposedOverrides;
    try {
      proposedOverrides = parseOverridesJs(overridesContent);
      const parsedKnowledge = JSON.parse(knowledgeContent);
      if (!parsedKnowledge || !Array.isArray(parsedKnowledge.products)) {
        throw new Error('รูปแบบ api/knowledge.json ไม่ถูกต้อง');
      }
    } catch (err) {
      return jsonResponse({ error: { message: err.message || 'ตรวจสอบรูปแบบไฟล์ไม่ผ่าน' } }, 400, origin);
    }

    const message = String(body?.message || 'Update CI-3D website and AI knowledge')
      .replace(/[\r\n]+/g, ' ')
      .trim()
      .slice(0, 160) || 'Update CI-3D website and AI knowledge';
    const baseOverrides = body?.baseOverrides && typeof body.baseOverrides === 'object' ? body.baseOverrides : null;

    try {
      for (let attempt = 0; attempt < 2; attempt++) {
        const rev = await readGitRevision(repoCfg, ghToken, fetchImpl);
        const { overrides: live } = await readGitOverridesAt(repoCfg, rev.sha, ghToken, fetchImpl);
        const effectiveOverrides = auth.role === 'editor'
          ? mergeEditorOverrides(live, proposedOverrides)
          : proposedOverrides;

        if (sameData(live, effectiveOverrides)) {
          return jsonResponse({ ok: true, sha: rev.sha, existing: true, role: auth.role }, 200, origin);
        }
        const baseConflict = baseOverrides
          ? (auth.role === 'editor'
              ? !sameData(live?.products || {}, baseOverrides?.products || {})
              : !sameData(live, baseOverrides))
          : false;
        if (baseConflict) {
          return jsonResponse({
            error: { message: 'มีผู้เผยแพร่ข้อมูลใหม่ ร่างยังอยู่ กรุณาสำรอง JSON แล้วดึงข้อมูลล่าสุดก่อนแก้ต่อ' },
          }, 409, origin);
        }
        const commitFiles = auth.role === 'editor'
          ? files.map(f => (
              f.path === 'cms-overrides.js'
                ? { ...f, content: serializeOverridesJs(effectiveOverrides, overridesContent) }
                : f
            ))
          : files;
        const tree = await ghApiFetch(
          ghToken,
          `${rev.root}/git/trees`,
          { method: 'POST', body: JSON.stringify({ base_tree: rev.tree, tree: commitFiles }) },
          fetchImpl
        );
        const commit = await ghApiFetch(
          ghToken,
          `${rev.root}/git/commits`,
          { method: 'POST', body: JSON.stringify({ message, tree: tree.sha, parents: [rev.sha] }) },
          fetchImpl
        );
        try {
          await ghApiFetch(
            ghToken,
            `${rev.root}/git/refs/heads/${rev.branchEnc}`,
            { method: 'PATCH', body: JSON.stringify({ sha: commit.sha, force: false }) },
            fetchImpl
          );
          return jsonResponse({ ok: true, sha: commit.sha, existing: false }, 200, origin);
        } catch (err) {
          if (![409, 422].includes(err.status) && !err.network && !(err.status >= 500)) throw err;
          const current = await readGitRevision(repoCfg, ghToken, fetchImpl);
          if (current.sha === commit.sha) {
            return jsonResponse({ ok: true, sha: commit.sha, existing: false }, 200, origin);
          }
          if (attempt || (current.sha === rev.sha && ![409, 422].includes(err.status))) throw err;
        }
      }
      return jsonResponse({ error: { message: 'เผยแพร่ไม่สำเร็จ กรุณาลองใหม่อีกครั้ง' } }, 409, origin);
    } catch (err) {
      return jsonResponse({ error: { message: err.message || 'เผยแพร่ข้อมูลขึ้น GitHub ไม่สำเร็จ' } }, err.status || 502, origin);
    }
  }

  return jsonResponse({ error: { message: 'Admin endpoint not found' } }, 404, origin);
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
      const ghToken = sanitizeKey(env?.GITHUB_TOKEN);
      const repoCfg = getRepoConfig(env);
      const out = {
        ok: true,
        service: 'ci3d-gemini-proxy',
        configured: Boolean(apiKey),
        publishConfigured: Boolean(ghToken),
        repo: `${repoCfg.owner}/${repoCfg.repo}`,
        branch: repoCfg.branch,
      };
      if (apiKey && (url.pathname === '/models' || url.searchParams.get('models') === '1')) {
        out.models = await discoverModels(apiKey, fetchImpl);
      }
      return jsonResponse(out, 200, originAllowed ? origin : '');
    }

    if (url.pathname.startsWith('/admin/')) {
      if (!origin || !originAllowed) {
        return jsonResponse({ error: { message: 'Origin not allowed' } }, 403, '');
      }
      return handleAdminRoute(request, url, env, fetchImpl, origin);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: { message: 'Method not allowed' } }, 405, originAllowed ? origin : '');
    }

    if (!origin || !originAllowed) {
      return jsonResponse({ error: { message: 'Origin not allowed' } }, 403, '');
    }

    const apiKey = sanitizeKey(env?.GEMINI_API_KEY);
    if (!apiKey) {
      return jsonResponse({ error: { message: 'GEMINI_API_KEY is not configured on Worker' } }, 500, origin);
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