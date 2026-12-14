/* =====================================================================
   CI-3D TOOLS — Liquid Glass Block Chat Drawer (Gemini 2.5 Flash · Text Only)
   - Open, airy chat canvas at top with subtle floating utility actions
   - Pill-shaped bottom composer with inline Model Selector dropup
   - Single model: Gemini 2.5 Flash (no "Free" label, no user-side API settings)
   - Strictly text-only queries (blocks image/file paste & drag-drop)
   - API Key & Team Proxy managed exclusively inside Admin Studio (admin.html)
   - Automatic RAG grounding from api/knowledge.json + current page context
   - Synced Light/Dark theme, TH/EN language, and lighter Prompt typography
   ===================================================================== */
(function () {
    'use strict';
    if (window.__ci3dAiChatWidgetInit) return;
    window.__ci3dAiChatWidgetInit = true;

    const DEFAULT_BUDDY_URL = 'https://ai.applicad.app/chat/agent/229';
    const API_CFG_KEY = 'ci3d_app_ai_config_v1';
    const CHAT_CFG_KEY = 'ci3d_app_ai_chat_cfg_v2';
    const ADMIN_OV_KEY = 'ci3d_admin_overrides_v3';

    const MODELS = [
        {
            id: 'app-ai',
            name: 'APP AI',
            short: 'APP AI',
            provider: 'app-ai',
            descTh: 'สอบถามรูปแบบข้อความเท่านั้น',
            descEn: 'Text-only queries'
        },
        {
            id: 'gemini-2.5-flash',
            name: 'Gemini Flash',
            short: 'Gemini Flash',
            provider: 'gemini',
            apiModel: 'gemini-flash-latest',
            descTh: 'สอบถามรูปแบบข้อความเท่านั้น',
            descEn: 'Text-only queries'
        }
    ];

    const PRODUCT_ALIASES = {
        archicad: ['archicad', 'อาคิแคด', 'อาร์คิแคด', 'graphisoft', 'bimcloud', 'bimx', 'eptar', 'thaibim', 'mep designer'],
        gstarcad: ['gstarcad', 'gstar', 'gstarbim', 'จีสตาร์แคด', 'cad', 'dwg', '2d cad', 'เขียนแบบ'],
        bluebeam: ['bluebeam', 'revu', 'บลูบีม', 'pdf ก่อสร้าง', 'markup', 'takeoff'],
        solibri: ['solibri', 'โซลิบริ', 'clash', 'ตรวจแบบ', 'model checker', 'ito', 'ifc check'],
        prota: ['prota', 'protastructure', 'โปรต้า', 'โครงสร้าง', 'วิเคราะห์โครงสร้าง', 'protadetails', 'protasteel'],
        'idea-statica': ['idea statica', 'ideastatica', 'idea', 'ไอเดีย', 'จุดต่อเหล็ก', 'connection', 'steel joint'],
        'primavera-p6': ['primavera', 'p6', 'พรีมาเวร่า', 'แผนงาน', 'gantt', 'eppm', 'ppm', 'oracle'],
        render: ['render', 'เรนเดอร์', 'twinmotion', 'd5', 'lumion', 'enscape', 'artlantis', 'chaos', 'vray', 'vr', 'animation'],
        'foxit-tools': ['foxit', 'ฟ็อกซิท', 'pdf editor', 'ocr', 'esign', 'แก้ pdf'],
        'site-around': ['site around', 'sitearound', 'ไซต์อราวด์', 'คุมงาน', 'หน้างาน', 'cm', 'fm', 'ตรวจรับงาน'],
        sketchup: ['sketchup', 'สเก็ตช์อัป', 'สเกตช์อัพ', 'trimble', '3d warehouse', 'layout'],
        matterport: ['matterport', 'แมตเทอร์พอร์ต', 'pro3', 'digital twin', 'สแกน 3d', 'สแกนพื้นที่', 'capture service'],
        utilities: ['utility', 'utilities', 'teamviewer', 'camtasia', 'picpick', 'รีโมต', 'อัดหน้าจอ', 'จับภาพหน้าจอ', 'โปรแกรมช่วยงาน']
    };

    const INTENT_RULES = {
        compare: ['เปรียบเทียบ', 'ต่างกัน', 'รุ่นไหน', 'แพ็กเกจ', 'แพคเกจ', 'studio', 'collaborate', 'max', 'compare', 'edition', 'plan', 'vs', 'tier'],
        install: ['ดาวน์โหลด', 'โหลด', 'ติดตั้ง', 'ตัวติดตั้ง', 'installer', 'download', 'setup', 'exe', 'dmg', 'mac', 'windows', 'version', 'เวอร์ชัน'],
        trial: ['ทดลอง', 'trial', 'ฟรี', '30 วัน', 'demo', 'license ชั่วคราว'],
        docs: ['คู่มือ', 'วิธีติดตั้ง', 'วิธีใช้', 'อบรม', 'สอน', 'manual', 'guide', 'training', 'tutorial', 'youtube', 'pdf คู่มือ'],
        sales: ['โบรชัวร์', 'ฝ่ายขาย', 'ขาย', 'ราคา', 'จุดขาย', 'เทคนิค', 'brochure', 'sales', 'pitch', 'price', 'spec', 'สเปค', 'เสนอราคา'],
        faq: ['คำถาม', 'faq', 'ยังไง', 'อย่างไร', 'ไหม', 'ได้ไหม', 'คืออะไร', 'ย้ายเครื่อง', 'license', 'ลิขสิทธิ์', 'รองรับ']
    };

    let knowledgeCache = null;
    let knowledgePromise = null;
    let isOpen = false;
    let isExpanded = false;
    let isPickerOpen = false;
    let isSending = false;
    let noticeTimer = null;
    let messages = [];
    const ZOHO_POPUP_NAME = 'ci3dAppAiZohoWindow';
    let activeZohoPopup = null;
    let zohoWatchTimer = null;

    function getLang() {
        try {
            const v = (localStorage.getItem('ci3d-lang') || document.documentElement.lang || 'th').toLowerCase();
            return v.startsWith('en') ? 'en' : 'th';
        } catch (e) {
            return 'th';
        }
    }

    function t(th, en) {
        return getLang() === 'en' ? en : th;
    }

    function esc(s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getBasePath() {
        const p = (window.location.pathname || '').replace(/\\/g, '/');
        return /\/products\/[^/]+$/i.test(p) ? '../' : '';
    }

    function getCurrentProductSlug() {
        const p = (window.location.pathname || '').replace(/\\/g, '/');
        const m = p.match(/\/products\/([a-z0-9-]+)\.html/i);
        return m ? m[1].toLowerCase() : null;
    }

    function getAdminOverrides() {
        let localOv = {};
        let pubOv = {};
        try {
            const raw = localStorage.getItem(ADMIN_OV_KEY);
            if (raw) localOv = JSON.parse(raw) || {};
        } catch (e) {}
        try {
            if (window.CI3D_ADMIN_OVERRIDES) pubOv = window.CI3D_ADMIN_OVERRIDES || {};
        } catch (e) {}
        return Object.assign({}, pubOv, localOv, {
            appAiConfig: Object.assign({}, pubOv.appAiConfig || {}, localOv.appAiConfig || {})
        });
    }

    function normalizeModelId(id) {
        if (id === 'gemini-2.5-flash-free') return 'gemini-2.5-flash';
        if (MODELS.some(m => m.id === id)) return id;
        return null;
    }

    function sanitizeApiKey(raw) {
        let s = String(raw || '').trim();
        s = s.replace(/^(GEMINI_API_KEY|GOOGLE_API_KEY|API_KEY)\s*=\s*/i, '');
        s = s.replace(/^["'`]+|["'`]+$/g, '');
        s = s.replace(/[\r\n\t]+/g, '').trim();
        return s;
    }

    function extractAgentIdFromUrl(url) {
        const m = String(url || '').match(/\/agent\/([a-zA-Z0-9_-]+)/i);
        return m ? m[1] : '';
    }

    function loadChatConfig() {
        const ov = getAdminOverrides();
        const pubCfg = (ov && ov.appAiConfig) || {};
        let saved = {};
        let legacy = {};
        try { saved = JSON.parse(localStorage.getItem(CHAT_CFG_KEY) || '{}') || {}; } catch (e) {}
        try { legacy = JSON.parse(localStorage.getItem(API_CFG_KEY) || '{}') || {}; } catch (e) {}

        const rawGeminiKey = saved.geminiKey || (legacy.provider === 'gemini' ? legacy.apiKey : '') || '';
        const proxyUrl = pubCfg.proxyUrl || saved.customEndpoint || '';
        const appAiEndpoint = pubCfg.appAiEndpoint || saved.appAiEndpoint || '';
        const rawAppAiKey = saved.appAiApiKey || (legacy.provider === 'app-ai' ? legacy.apiKey : '') || '';
        const buddyUrl = pubCfg.buddyUrl || legacy.buddyUrl || DEFAULT_BUDDY_URL;
        const inferredAgentId = extractAgentIdFromUrl(buddyUrl) || '229';
        const appAiAgentId = pubCfg.appAiAgentId || saved.appAiAgentId || inferredAgentId;
        const appAiFormat = pubCfg.appAiFormat || saved.appAiFormat || 'auto';
        const selectedModel = normalizeModelId(saved.selectedModel)
            || normalizeModelId(pubCfg.defaultModel)
            || MODELS[0].id;

        return {
            selectedModel,
            geminiKey: sanitizeApiKey(rawGeminiKey),
            customEndpoint: String(proxyUrl || '').trim(),
            appAiEndpoint: String(appAiEndpoint || '').trim(),
            appAiApiKey: sanitizeApiKey(rawAppAiKey),
            appAiAgentId: String(appAiAgentId || '229').trim() || '229',
            appAiFormat: String(appAiFormat || 'auto').trim() || 'auto'
        };
    }

    function saveSelectedModel(modelId) {
        const valid = normalizeModelId(modelId) || MODELS[0].id;
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem(CHAT_CFG_KEY) || '{}') || {}; } catch (e) {}
        saved.selectedModel = valid;
        try { localStorage.setItem(CHAT_CFG_KEY, JSON.stringify(saved)); } catch (e) {}
    }

    function getActiveModel() {
        const cfg = loadChatConfig();
        return MODELS.find(m => m.id === cfg.selectedModel) || MODELS[0];
    }

    function isModelReady(cfg, model) {
        const m = model || getActiveModel();
        if (m.provider === 'app-ai') return true;
        return Boolean(cfg.customEndpoint || cfg.geminiKey);
    }

    async function loadKnowledge() {
        if (knowledgeCache) return knowledgeCache;
        if (knowledgePromise) return knowledgePromise;
        const base = getBasePath();
        const url = base + 'api/knowledge.json?v=20261214_v15';
        knowledgePromise = fetch(url, { cache: 'default' })
            .then(r => {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(data => {
                knowledgeCache = data;
                return data;
            })
            .catch(() => null);
        return knowledgePromise;
    }

    function detectProducts(query, fallbackSlug) {
        const q = String(query || '').toLowerCase();
        const hits = [];
        for (const [slug, words] of Object.entries(PRODUCT_ALIASES)) {
            for (const w of words) {
                if (q.includes(w)) {
                    hits.push(slug);
                    break;
                }
            }
        }
        if (!hits.length && fallbackSlug) hits.push(fallbackSlug);
        return hits;
    }

    function detectIntents(query) {
        const q = String(query || '').toLowerCase();
        const intents = [];
        for (const [intent, words] of Object.entries(INTENT_RULES)) {
            if (words.some(w => q.includes(w))) intents.push(intent);
        }
        return intents;
    }

    function tokenize(q) {
        return String(q || '')
            .toLowerCase()
            .replace(/[^\p{L}\p{N}.+-]+/gu, ' ')
            .trim()
            .split(/\s+/)
            .filter(w => w.length >= 2);
    }

    function scoreText(text, tokens, rawLower) {
        const hay = String(text || '').toLowerCase();
        if (!hay) return 0;
        let score = 0;
        if (rawLower.length >= 3 && hay.includes(rawLower)) score += 12;
        for (const tok of tokens) {
            if (hay.includes(tok)) score += (tok.length >= 4 ? 3.2 : 2);
        }
        return score;
    }

    function collectRelevantContext(kb, query) {
        if (!kb || !Array.isArray(kb.products)) return { products: [], faqs: [], resources: [] };
        const pageSlug = getCurrentProductSlug();
        const targetSlugs = detectProducts(query, pageSlug);
        const intents = detectIntents(query);
        const tokens = tokenize(query);
        const rawLower = String(query || '').trim().toLowerCase();

        const targetProducts = targetSlugs
            .map(s => kb.products.find(p => p.slug === s))
            .filter(Boolean);

        const pool = targetProducts.length ? targetProducts : kb.products;

        const faqHits = [];
        for (const prod of pool) {
            const boost = targetSlugs.includes(prod.slug) ? 3 : 0;
            for (const item of (prod.faq || [])) {
                const s = scoreText(item.question, tokens, rawLower) * 1.4
                    + scoreText(item.answer, tokens, rawLower) * 0.7
                    + boost;
                if (s > boost || (intents.includes('faq') && targetProducts.length)) {
                    faqHits.push({ product: prod, item, score: s + (intents.includes('faq') ? 2 : 0) });
                }
            }
        }
        faqHits.sort((a, b) => b.score - a.score);

        const resHits = [];
        const tabMap = { install: 'ดาวน์โหลด', trial: 'ทดลองใช้', docs: 'คู่มือ', sales: 'เอกสารฝ่ายขาย' };
        for (const prod of pool) {
            const boost = targetSlugs.includes(prod.slug) ? 3 : 0;
            const resObj = prod.resources || {};
            for (const [tabKey, list] of Object.entries(resObj)) {
                if (!Array.isArray(list)) continue;
                const intentBoost = intents.includes(tabKey) ? 6 : 0;
                for (const r of list) {
                    const text = `${prod.name} ${r.group || ''} ${r.title || ''} ${r.description || ''} ${r.label || ''}`;
                    const s = scoreText(text, tokens, rawLower) + boost + intentBoost;
                    if (s > boost || intentBoost > 0) {
                        resHits.push({
                            product: prod,
                            tabKey,
                            tabLabel: tabMap[tabKey] || tabKey,
                            item: r,
                            score: s
                        });
                    }
                }
            }
        }
        resHits.sort((a, b) => b.score - a.score);

        return {
            intents,
            targetProducts,
            faqs: faqHits.slice(0, 5),
            resources: resHits.slice(0, 8)
        };
    }

    function buildRagPromptContext(kb, query) {
        if (!kb || !Array.isArray(kb.products)) return '';
        const ctx = collectRelevantContext(kb, query);
        const parts = [];
        const pageSlug = getCurrentProductSlug();
        if (pageSlug) parts.push(`User is currently viewing product page: ${pageSlug}`);

        const prods = ctx.targetProducts.length ? ctx.targetProducts : kb.products.slice(0, 4);
        for (const p of prods.slice(0, 3)) {
            const ki = (p.keyInfo || []).map(k => `${k.label}: ${k.value}`).join(' | ');
            parts.push(`PRODUCT: ${p.name} (${p.latestVersion || ''})\nSummary: ${p.summary || ''}\nKeyInfo: ${ki}`);
            if (p.editionComparisonSummary) {
                parts.push(`Comparison (${p.name}):\n${p.editionComparisonSummary}`);
            }
        }
        if (ctx.faqs.length) {
            parts.push('RELEVANT FAQS:\n' + ctx.faqs.slice(0, 5).map(f => `- [${f.product.name}] Q: ${f.item.question}\n  A: ${f.item.answer}`).join('\n'));
        }
        if (ctx.resources.length) {
            parts.push('RELEVANT LINKS:\n' + ctx.resources.slice(0, 8).map(r => `- [${r.product.name}/${r.tabLabel}] ${r.item.title}: ${r.item.url}`).join('\n'));
        }
        return parts.join('\n\n').slice(0, 7500);
    }

    function answerWithAppAi(query, kb) {
        const isEn = getLang() === 'en';
        const q = String(query || '').trim();
        const qLower = q.toLowerCase();
        if (!kb || !Array.isArray(kb.products)) {
            return isEn
                ? 'Unable to load the CI-3D knowledge base right now. Please try again shortly.'
                : 'ไม่สามารถโหลดฐานข้อมูลสินค้าได้ชั่วคราว กรุณาลองใหม่อีกครั้งค่ะ';
        }

        if (/(ซอฟต์แวร์อะไรบ้าง|สินค้าอะไรบ้าง|มีอะไรบ้าง|ทั้งหมดกี่|list all|all products|all 13)/i.test(qLower)) {
            const lines = kb.products.map((p, i) => {
                const ver = p.latestVersion ? ` (${p.latestVersion})` : '';
                return `${i + 1}. **${p.name}**${ver} — ${p.summary || ''}`;
            });
            const header = isEn
                ? `CI-3D TOOLS currently covers **${kb.products.length} products**:`
                : `**CI-3D TOOLS** รวมข้อมูลซอฟต์แวร์ทั้งหมด **${kb.products.length} รายการ** ค่ะ:`;
            return `${header}\n${lines.join('\n')}`;
        }

        const ctx = collectRelevantContext(kb, q);
        const sections = [];

        if (ctx.intents.includes('compare') && ctx.targetProducts.length) {
            for (const p of ctx.targetProducts.slice(0, 1)) {
                if (p.editionComparisonSummary) {
                    sections.push(`**${isEn ? 'Plan Comparison' : 'เปรียบเทียบรุ่น'} — ${p.name}**\n${p.editionComparisonSummary}`);
                } else if (p.summary) {
                    sections.push(`**${p.name}**\n${p.summary}`);
                }
            }
        } else if (ctx.targetProducts.length) {
            const p = ctx.targetProducts[0];
            const ver = p.latestVersion ? ` (${p.latestVersion})` : '';
            const ki = (p.keyInfo || []).slice(0, 3).map(k => `• **${k.label}:** ${k.value}`).join('\n');
            sections.push(`**${p.name}**${ver}\n${p.summary || ''}${ki ? '\n' + ki : ''}`);
        }

        if (ctx.faqs.length) {
            const faqLines = ctx.faqs.slice(0, 2).map(f => `• **${f.item.question}**\n${f.item.answer}`);
            sections.push(`${isEn ? '**Related Q&A**' : '**คำตอบที่เกี่ยวข้อง**'}\n${faqLines.join('\n')}`);
        }

        if (ctx.resources.length) {
            const maxRes = sections.length ? 4 : 6;
            const resLines = ctx.resources.slice(0, maxRes).map(r => {
                const title = r.item.title || r.item.label || r.product.name;
                return r.item.url
                    ? `• [${r.product.name} · ${title}](${r.item.url})`
                    : `• ${r.product.name} · ${title}`;
            });
            sections.push(`${isEn ? '**Related Links**' : '**ลิงก์ที่เกี่ยวข้อง**'}\n${resLines.join('\n')}`);
        }

        if (sections.length) {
            return sections.join('\n\n');
        }

        return isEn
            ? 'No exact match found in the CI-3D catalog. Try naming a software (such as Archicad, GstarCAD, Bluebeam, Solibri, Prota, Render, SketchUp, Matterport) or ask for downloads, comparisons, brochures, or FAQs.'
            : 'ยังไม่พบข้อมูลที่ตรงกับคำค้นในฐานข้อมูล CI-3D ค่ะ ลองระบุชื่อซอฟต์แวร์ (เช่น Archicad, GstarCAD, Bluebeam, Solibri, Prota, Render, SketchUp, Matterport) หรือถามเรื่องดาวน์โหลด เปรียบเทียบรุ่น โบรชัวร์ และ FAQ ได้เลยค่ะ';
    }

    let appAiConversationId = '';
    function getAppAiSessionUser() {
        const key = 'ci3d_app_ai_user_sid_v1';
        try {
            let sid = sessionStorage.getItem(key);
            if (!sid) {
                sid = 'ci3d-' + Math.random().toString(36).slice(2, 10) + '-' + Date.now().toString(36);
                sessionStorage.setItem(key, sid);
            }
            return sid;
        } catch (e) {
            return 'ci3d-web-user';
        }
    }

    function extractAiReplyFromJson(obj) {
        if (!obj) return { text: '', conversationId: '' };
        const convId = obj.conversation_id || obj.conversationId || obj.topic_id || obj.topicId || obj.session_id || obj.sessionId || obj.thread_id || (obj.data && (obj.data.conversation_id || obj.data.topic_id || obj.data.session_id)) || '';
        let text = '';
        if (typeof obj === 'string') {
            text = obj;
        } else if (obj.choices && obj.choices[0]) {
            const c0 = obj.choices[0];
            text = (c0.message && c0.message.content) || (c0.delta && c0.delta.content) || c0.text || '';
        } else if (obj.candidates && obj.candidates[0] && obj.candidates[0].content && obj.candidates[0].content.parts) {
            text = obj.candidates[0].content.parts.map(p => p.text || '').join('\n');
        } else if (typeof obj.answer === 'string') {
            text = obj.answer;
        } else if (obj.data && typeof obj.data.answer === 'string') {
            text = obj.data.answer;
        } else if (obj.data && typeof obj.data.reply === 'string') {
            text = obj.data.reply;
        } else if (obj.data && typeof obj.data.response === 'string') {
            text = obj.data.response;
        } else if (obj.data && typeof obj.data.text === 'string') {
            text = obj.data.text;
        } else if (obj.data && typeof obj.data.content === 'string') {
            text = obj.data.content;
        } else if (typeof obj.reply === 'string') {
            text = obj.reply;
        } else if (typeof obj.response === 'string') {
            text = obj.response;
        } else if (typeof obj.output === 'string') {
            text = obj.output;
        } else if (typeof obj.result === 'string') {
            text = obj.result;
        } else if (typeof obj.content === 'string') {
            text = obj.content;
        } else if (typeof obj.text === 'string') {
            text = obj.text;
        } else if (typeof obj.message === 'string') {
            text = obj.message;
        } else if (obj.message && typeof obj.message.content === 'string') {
            text = obj.message.content;
        } else if (obj.message && typeof obj.message.text === 'string') {
            text = obj.message.text;
        }
        return { text: String(text || '').trim(), conversationId: String(convId || '').trim() };
    }

    function parseAppAiResponseBody(rawText, contentType) {
        const trimmed = String(rawText || '').trim();
        if (!trimmed) return { text: '', conversationId: '' };

        // Try direct JSON first
        if (trimmed.startsWith('{') || trimmed.startsWith('[') || (contentType && contentType.includes('application/json'))) {
            try {
                const parsed = JSON.parse(trimmed);
                const res = extractAiReplyFromJson(parsed);
                if (res.text) return res;
            } catch (e) {}
        }

        // Parse Server-Sent Events (SSE) stream chunks
        if (trimmed.includes('data:') || (contentType && contentType.includes('text/event-stream'))) {
            const chunks = [];
            let convId = '';
            const lines = trimmed.split(/\r?\n/);
            for (const line of lines) {
                const m = line.match(/^data:\s*(.+)$/);
                if (!m) continue;
                const payload = m[1].trim();
                if (!payload || payload === '[DONE]') continue;
                try {
                    const obj = JSON.parse(payload);
                    if (!convId) convId = obj.conversation_id || obj.conversationId || obj.topic_id || obj.topicId || obj.session_id || '';
                    const chunk = (obj.choices && obj.choices[0] && ((obj.choices[0].delta && obj.choices[0].delta.content) || (obj.choices[0].message && obj.choices[0].message.content)))
                        || (typeof obj.answer === 'string' ? obj.answer : '')
                        || (typeof obj.delta === 'string' ? obj.delta : '')
                        || (typeof obj.text === 'string' ? obj.text : '')
                        || (typeof obj.content === 'string' ? obj.content : '');
                    if (chunk) chunks.push(chunk);
                } catch (e) {
                    chunks.push(payload);
                }
            }
            if (chunks.length) {
                return { text: chunks.join('').trim(), conversationId: String(convId || '').trim() };
            }
        }

        // Plain text fallback (guard against accidentally returning full HTML error pages)
        if (!/^<!doctype html|^<html/i.test(trimmed)) {
            return { text: trimmed, conversationId: '' };
        }
        return { text: '', conversationId: '' };
    }

    function getPriorHistoryTurns(maxTurns) {
        // messages currently ends with [..., currentUserMsg, pendingAssistantPlaceholder]
        const prior = messages.slice(0, Math.max(0, messages.length - 2))
            .filter(m => (m.role === 'user' || m.role === 'assistant') && m.text && !m.loading && !m.isSystemError)
            .slice(-(maxTurns || 6));
        const merged = [];
        for (const m of prior) {
            const role = m.role === 'assistant' ? 'assistant' : 'user';
            if (merged.length && merged[merged.length - 1].role === role) {
                merged[merged.length - 1].content += '\n' + String(m.text);
            } else {
                merged.push({ role, content: String(m.text) });
            }
        }
        // Gemini requires history to start with a user turn when non-empty
        while (merged.length && merged[0].role !== 'user') merged.shift();
        // Ensure we never end with a user turn right before appending current query
        while (merged.length && merged[merged.length - 1].role === 'user') merged.pop();
        return merged;
    }

    function extractGeminiReplyText(data) {
        if (!data) return '';
        const parts = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
        if (Array.isArray(parts) && parts.length) {
            const visible = parts
                .filter(p => p && !p.thought && typeof p.text === 'string' && p.text.trim())
                .map(p => p.text)
                .join('\n')
                .trim();
            if (visible) return visible;
            const anyText = parts
                .filter(p => p && typeof p.text === 'string')
                .map(p => p.text)
                .join('\n')
                .trim();
            if (anyText) return anyText;
        }
        return String(
            (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content)
            || data.reply
            || data.answer
            || data.text
            || ''
        ).trim();
    }

    async function callAppAiAgent(cfg, query) {
        const endpoint = cfg.appAiEndpoint;
        if (!endpoint) throw new Error('APPAI_ENDPOINT_MISSING');

        const agentId = cfg.appAiAgentId || '229';
        const fmt = cfg.appAiFormat || 'auto';
        const historyTurns = getPriorHistoryTurns(8);

        const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream, text/plain' };
        if (cfg.appAiApiKey) {
            headers['Authorization'] = /^Bearer\s+/i.test(cfg.appAiApiKey) ? cfg.appAiApiKey : ('Bearer ' + cfg.appAiApiKey);
        }

        let payload;
        if (fmt === 'openai') {
            payload = {
                model: 'agent/' + agentId,
                agent_id: agentId,
                messages: [...historyTurns, { role: 'user', content: String(query) }],
                stream: false
            };
        } else if (fmt === 'agent') {
            payload = {
                agent_id: agentId,
                agentId,
                query: String(query),
                message: String(query),
                prompt: String(query),
                inputs: {},
                response_mode: 'blocking',
                conversation_id: appAiConversationId || '',
                topic_id: appAiConversationId || '',
                user: getAppAiSessionUser()
            };
        } else {
            payload = {
                agent_id: agentId,
                agentId,
                model: 'agent/' + agentId,
                query: String(query),
                message: String(query),
                prompt: String(query),
                inputs: {},
                response_mode: 'blocking',
                stream: false,
                conversation_id: appAiConversationId || '',
                topic_id: appAiConversationId || '',
                user: getAppAiSessionUser(),
                messages: [...historyTurns, { role: 'user', content: String(query) }]
            };
        }

        const resp = await fetch(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload)
        });
        const ct = resp.headers.get('content-type') || '';
        const rawText = await resp.text();
        if (!resp.ok) {
            let errMsg = `APP AI HTTP ${resp.status}`;
            try {
                const errObj = JSON.parse(rawText);
                errMsg = (errObj && errObj.error && (errObj.error.message || errObj.error)) || errObj.message || errMsg;
            } catch (e) {}
            const e = new Error(String(errMsg));
            e.status = resp.status;
            throw e;
        }
        const parsed = parseAppAiResponseBody(rawText, ct);
        if (parsed.conversationId) appAiConversationId = parsed.conversationId;
        if (!parsed.text) throw new Error('Empty response from APP AI');
        return parsed.text;
    }

    const GEMINI_FALLBACK_MODELS = [
        'gemini-flash-latest',
        'gemini-3.8-flash',
        'gemini-3.5-flash-lite',
        'gemini-2.5-flash',
        'gemini-2.5-flash-lite',
        'gemini-2.0-flash'
    ];
    const discoveredGeminiCache = {};

    async function discoverGeminiFlashModels(apiKey) {
        const keyTag = String(apiKey || '').slice(0, 14);
        if (!keyTag) return [];
        if (discoveredGeminiCache[keyTag]) return discoveredGeminiCache[keyTag];
        try {
            const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}&pageSize=100`);
            if (!resp.ok) return [];
            const data = await resp.json().catch(() => ({}));
            const list = Array.isArray(data && data.models) ? data.models : [];
            const skipRe = /embedding|aqa|imagen|veo|tts|audio|live|vision|robotics|computer-use|learnlm|gemma|bison|gecko|nano/i;
            const names = list
                .filter(m => m && m.name && Array.isArray(m.supportedGenerationMethods) && m.supportedGenerationMethods.includes('generateContent'))
                .map(m => String(m.name).replace(/^models\//, ''))
                .filter(n => /^gemini-/i.test(n) && !skipRe.test(n));

            const score = (n) => {
                const l = n.toLowerCase();
                let s = 0;
                if (l.includes('flash')) s += 120;
                if (l.includes('latest')) s += 45;
                if (!l.includes('preview') && !l.includes('exp')) s += 20;
                const v = l.match(/gemini-(\d+(?:\.\d+)?)/);
                if (v) s += Math.round(parseFloat(v[1]) * 10);
                if (l.includes('lite')) s -= 2;
                return s;
            };
            names.sort((a, b) => score(b) - score(a));
            const top = names.slice(0, 8);
            if (top.length) discoveredGeminiCache[keyTag] = top;
            return top;
        } catch (e) {
            return [];
        }
    }

    async function callDirectGeminiModel(apiModel, apiKey, sysPrompt, contents) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(apiModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

        const sendReq = async (bodyObj) => {
            const resp = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyObj)
            });
            const data = await resp.json().catch(() => ({}));
            return { resp, data };
        };

        const makeBody = (opts) => {
            const genCfg = { temperature: 0.35, maxOutputTokens: 2048 };
            if (opts && opts.disableThinking) {
                genCfg.thinkingConfig = { thinkingBudget: 0 };
            }
            if (opts && opts.inlineSystem) {
                const merged = contents.map((c, idx) => idx === 0
                    ? { role: c.role, parts: [{ text: sysPrompt + '\n\n' + ((c.parts && c.parts[0] && c.parts[0].text) || '') }] }
                    : c
                );
                return { contents: merged, generationConfig: genCfg };
            }
            return {
                systemInstruction: { parts: [{ text: sysPrompt }] },
                contents,
                generationConfig: genCfg
            };
        };

        // Attempt 1: Standard camelCase payload without forcing legacy thinkingConfig
        let { resp, data } = await sendReq(makeBody({}));

        // If 400 complains about systemInstruction, retry with inline system prompt
        if (!resp.ok && resp.status === 400 && /systemInstruction|system_instruction/i.test(String(data && data.error && data.error.message || ''))) {
            ({ resp, data } = await sendReq(makeBody({ inlineSystem: true })));
        }

        if (!resp.ok) {
            const msg = (data && data.error && data.error.message) || `Gemini HTTP ${resp.status}`;
            const e = new Error(msg);
            e.status = resp.status;
            e.code = (data && data.error && data.error.status) || '';
            throw e;
        }

        let text = extractGeminiReplyText(data);
        // If response text is empty (e.g. thinking consumed token budget on 2.5 Flash), retry once with thinkingBudget: 0
        if (!text && /^gemini-2\.5/i.test(apiModel)) {
            const retry = await sendReq(makeBody({ disableThinking: true }));
            if (retry.resp.ok) {
                text = extractGeminiReplyText(retry.data);
                data = retry.data;
            }
        }

        if (!text) {
            const finish = data && data.candidates && data.candidates[0] && data.candidates[0].finishReason;
            const e = new Error(finish ? `Empty response (${finish})` : 'Empty response from Gemini');
            e.status = 502;
            throw e;
        }
        return text;
    }

    async function callGemini(model, cfg, query, kb) {
        const ragContext = buildRagPromptContext(kb, query);
        const isEn = getLang() === 'en';
        const sysPrompt = [
            'You are a concise, accurate text-only helper for CI-3D TOOLS (AppliCAD Thailand construction software sales & technical support).',
            'This chat is strictly text-only. Answer clearly in plain text using the provided CI-3D knowledge context.',
            'Include relevant official URLs when helpful. Never invent download links or prices that are not in the context.',
            isEn ? 'Reply in English unless the user writes in Thai.' : 'Reply in natural, polite Thai (keep software/technical names in English).',
            ragContext ? `\n--- CI-3D KNOWLEDGE CONTEXT ---\n${ragContext}` : ''
        ].join('\n');

        const historyTurns = getPriorHistoryTurns(6);
        let proxyErr = null;

        // 1. Prefer Team Gemini Proxy URL (configured by Admin and shared via Publish)
        if (cfg.customEndpoint) {
            try {
                const resp = await fetch(cfg.customEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        model: model.apiModel || 'gemini-flash-latest',
                        temperature: 0.35,
                        max_tokens: 2048,
                        messages: [
                            { role: 'system', content: sysPrompt },
                            ...historyTurns,
                            { role: 'user', content: String(query) }
                        ]
                    })
                });
                const data = await resp.json().catch(() => ({}));
                if (!resp.ok) {
                    const e = new Error((data && data.error && (data.error.message || data.error)) || `Proxy HTTP ${resp.status}`);
                    e.status = resp.status;
                    throw e;
                }
                const text = extractGeminiReplyText(data);
                if (!text) throw new Error('Empty response from Gemini Proxy');
                return text;
            } catch (err) {
                proxyErr = err;
                // If user also has a direct Gemini Key on this device, fall through to try it
                if (!cfg.geminiKey) throw err;
            }
        }

        // 2. Direct Google Gemini API with automatic live model discovery + fallback
        if (cfg.geminiKey) {
            const discovered = await discoverGeminiFlashModels(cfg.geminiKey);
            const candidates = [...discovered, ...GEMINI_FALLBACK_MODELS]
                .filter((m, idx, arr) => m && arr.indexOf(m) === idx);
            const contents = historyTurns.map(h => ({
                role: h.role === 'assistant' ? 'model' : 'user',
                parts: [{ text: String(h.content) }]
            }));
            contents.push({ role: 'user', parts: [{ text: String(query) }] });

            let bestErr = null;
            const errRank = (e) => {
                const st = Number(e && e.status || 0);
                if (st === 401 || st === 403) return 5;
                if (st === 400 && /key|api_key|invalid_argument/i.test(String(e && e.message || ''))) return 5;
                if (st === 429) return 4;
                if (st === 503 || st === 500 || st === 502) return 3;
                if (st === 404) return 2;
                return 1;
            };

            for (const apiModel of candidates) {
                try {
                    return await callDirectGeminiModel(apiModel, cfg.geminiKey, sysPrompt, contents);
                } catch (err) {
                    if (!bestErr || errRank(err) > errRank(bestErr)) bestErr = err;
                    const st = Number(err && err.status || 0);
                    const msg = String(err && err.message || '');
                    // Stop immediately on invalid API key or referrer/permission block
                    if (st === 401 || st === 403 || (st === 400 && /api key not valid|api_key_invalid|permission/i.test(msg))) {
                        throw err;
                    }
                    // Continue trying next active Flash model on 404 / 429 / 5xx / model-unsupported 400
                    if (st === 404 || st === 429 || st === 500 || st === 502 || st === 503 || st === 400) {
                        continue;
                    }
                    throw err;
                }
            }
            throw bestErr || proxyErr || new Error('Gemini unavailable');
        }

        throw proxyErr || new Error('ADMIN_SETUP_REQUIRED');
    }

    function formatRichText(text) {
        let html = esc(text);
        html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
        html = html.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        html = html.replace(/\n/g, '<br>');
        return html;
    }

    function createAppAiLogoSvg(gradId, size) {
        return `<svg class="ci3d-appai-svg" width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <defs>
                <linearGradient id="${gradId}" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="var(--ci3d-ai-g1, #9333ea)"/>
                    <stop offset="52%" stop-color="var(--ci3d-ai-g2, #4f46e5)"/>
                    <stop offset="100%" stop-color="var(--ci3d-ai-g3, #1d149b)"/>
                </linearGradient>
            </defs>
            <g stroke="url(#${gradId})" stroke-width="1.9" stroke-linecap="round">
                <line x1="11.5" y1="3" x2="11.5" y2="7"/>
                <line x1="16" y1="3" x2="16" y2="7"/>
                <line x1="20.5" y1="3" x2="20.5" y2="7"/>
                <line x1="11.5" y1="25" x2="11.5" y2="29"/>
                <line x1="16" y1="25" x2="16" y2="29"/>
                <line x1="20.5" y1="25" x2="20.5" y2="29"/>
                <line x1="3" y1="11.5" x2="7" y2="11.5"/>
                <line x1="3" y1="16" x2="7" y2="16"/>
                <line x1="3" y1="20.5" x2="7" y2="20.5"/>
                <line x1="25" y1="11.5" x2="29" y2="11.5"/>
                <line x1="25" y1="16" x2="29" y2="16"/>
                <line x1="25" y1="20.5" x2="29" y2="20.5"/>
            </g>
            <rect x="7" y="7" width="18" height="18" rx="3.4" stroke="url(#${gradId})" stroke-width="1.9" fill="none"/>
            <path d="M10.4 20.3L13.4 11.7L16.4 20.3M11.4 17.7H15.4" stroke="url(#${gradId})" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
            <line x1="19.6" y1="14.9" x2="19.6" y2="20.3" stroke="url(#${gradId})" stroke-width="1.9" stroke-linecap="round"/>
            <circle cx="19.6" cy="12.1" r="1.2" fill="url(#${gradId})"/>
        </svg>`;
    }

    function getAppAiPortalUrl() {
        const ov = getAdminOverrides();
        const raw = (ov && ov.appAiConfig && ov.appAiConfig.buddyUrl) || DEFAULT_BUDDY_URL;
        const clean = String(raw || '').trim();
        if (!clean || clean === 'https://ai.applicad.app/' || clean === 'https://ai.applicad.app' ||
            clean === 'https://app-ai.applicadthai.com/' || clean === 'https://app-ai.applicadthai.com') {
            return DEFAULT_BUDDY_URL;
        }
        return clean;
    }

    function getAppAiZohoLoginUrl() {
        const portal = getAppAiPortalUrl();
        try {
            const u = new URL(portal);
            const cb = encodeURIComponent(u.pathname + u.search);
            return `${u.origin}/account/login?callbackUrl=${cb}`;
        } catch (e) {
            return 'https://ai.applicad.app/account/login?callbackUrl=%2Fchat%2Fagent%2F229';
        }
    }

    function copyTextSilently(text) {
        const str = String(text || '').trim();
        if (!str) return false;
        let ok = false;
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(str).catch(() => {});
                ok = true;
            }
        } catch (e) {}
        if (!ok) {
            try {
                const ta = document.createElement('textarea');
                ta.value = str;
                ta.setAttribute('readonly', '');
                ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;';
                document.body.appendChild(ta);
                ta.select();
                ok = document.execCommand('copy');
                document.body.removeChild(ta);
            } catch (e) {}
        }
        return ok;
    }

    function openAppAiZohoWindow(mode) {
        const url = mode === 'direct' ? getAppAiPortalUrl() : getAppAiZohoLoginUrl();

        // Reuse existing docked popup if still open
        try {
            if (activeZohoPopup && !activeZohoPopup.closed) {
                if (mode === 'login') {
                    try { activeZohoPopup.location.href = url; } catch (e) {}
                }
                activeZohoPopup.focus();
                return { opened: true, reused: true, blocked: false, url };
            }
        } catch (e) {}

        const isMobile = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
        let win = null;

        try {
            if (isMobile) {
                win = window.open(url, ZOHO_POPUP_NAME);
            } else {
                const availW = (window.screen && window.screen.availWidth) ? window.screen.availWidth : window.innerWidth;
                const availH = (window.screen && window.screen.availHeight) ? window.screen.availHeight : window.innerHeight;
                const w = Math.min(460, Math.max(400, Math.round(availW * 0.32)));
                const h = Math.min(760, Math.max(600, availH - 80));
                const baseLeft = typeof window.screenX === 'number' ? window.screenX : (window.screenLeft || 0);
                const baseTop = typeof window.screenY === 'number' ? window.screenY : (window.screenTop || 0);
                const outerW = window.outerWidth || window.innerWidth || availW;
                const outerH = window.outerHeight || window.innerHeight || availH;
                const left = Math.max(0, Math.round(baseLeft + outerW - w - 16));
                const top = Math.max(0, Math.round(baseTop + Math.max(32, (outerH - h) / 2)));
                const features = `popup=yes,width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`;
                win = window.open(url, ZOHO_POPUP_NAME, features);
            }
        } catch (e) {
            win = null;
        }

        if (win) {
            activeZohoPopup = win;
            try { win.focus(); } catch (e) {}
            if (zohoWatchTimer) clearInterval(zohoWatchTimer);
            zohoWatchTimer = setInterval(() => {
                try {
                    if (!activeZohoPopup || activeZohoPopup.closed) {
                        activeZohoPopup = null;
                        clearInterval(zohoWatchTimer);
                        zohoWatchTimer = null;
                    }
                } catch (e) {
                    activeZohoPopup = null;
                    clearInterval(zohoWatchTimer);
                    zohoWatchTimer = null;
                }
            }, 1200);
            return { opened: true, reused: false, blocked: false, url };
        }
        return { opened: false, reused: false, blocked: true, url };
    }

    function openExternalBuddyPopup(mode) {
        return openAppAiZohoWindow(mode || 'chat');
    }

    function injectStyles() {
        if (document.getElementById('ci3d-ai-chat-style')) return;
        const style = document.createElement('style');
        style.id = 'ci3d-ai-chat-style';
        style.textContent = `
            /* === Floating APP AI Glass Pill Trigger (Original Logo & Style) === */
            .ci3d-ai-fab {
                --ci3d-ai-g1: #9333ea;
                --ci3d-ai-g2: #4f46e5;
                --ci3d-ai-g3: #1d149b;
                position: fixed;
                right: 22px;
                bottom: 22px;
                z-index: 9998;
                height: 46px;
                padding: 0 16px 0 12px;
                border-radius: 999px;
                border: 1.5px solid rgba(255, 255, 255, 0.9);
                background: linear-gradient(150deg, rgba(255, 255, 255, 0.86) 0%, rgba(241, 245, 249, 0.72) 100%);
                backdrop-filter: blur(24px) saturate(185%);
                -webkit-backdrop-filter: blur(24px) saturate(185%);
                color: #0f172a;
                font-family: 'Prompt', -apple-system, BlinkMacSystemFont, sans-serif;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                font-size: 13.5px;
                font-weight: 500;
                letter-spacing: 0.02em;
                cursor: pointer;
                box-shadow:
                    0 12px 30px -8px rgba(79, 70, 229, 0.28),
                    0 2px 8px rgba(15, 23, 42, 0.08),
                    inset 0 1.5px 1px rgba(255, 255, 255, 0.96);
                transition: transform 0.2s ease, box-shadow 0.25s ease, opacity 0.2s ease;
                outline: none;
            }
            .ci3d-ai-fab::before {
                content: '';
                position: absolute;
                inset: -4px;
                border-radius: 999px;
                background: linear-gradient(135deg, rgba(147, 51, 234, 0.42), rgba(79, 70, 229, 0.36), rgba(56, 189, 248, 0.36));
                filter: blur(12px);
                opacity: 0.45;
                z-index: -1;
                transition: opacity 0.25s ease;
                pointer-events: none;
            }
            .ci3d-ai-fab:hover,
            .ci3d-ai-fab.is-open {
                transform: translateY(-2px);
                box-shadow:
                    0 16px 36px -8px rgba(79, 70, 229, 0.38),
                    0 3px 10px rgba(15, 23, 42, 0.1),
                    inset 0 1.5px 1px rgba(255, 255, 255, 1);
            }
            .ci3d-ai-fab:hover::before,
            .ci3d-ai-fab.is-open::before {
                opacity: 0.82;
            }
            [data-theme="dark"] .ci3d-ai-fab,
            body.dark-mode .ci3d-ai-fab {
                --ci3d-ai-g1: #c084fc;
                --ci3d-ai-g2: #818cf8;
                --ci3d-ai-g3: #60a5fa;
                background: linear-gradient(150deg, rgba(30, 41, 59, 0.86) 0%, rgba(15, 23, 42, 0.78) 100%);
                border-color: rgba(255, 255, 255, 0.18);
                color: #f8fafc;
                box-shadow:
                    0 14px 34px -8px rgba(0, 0, 0, 0.6),
                    inset 0 1px 0 rgba(255, 255, 255, 0.22);
            }
            .ci3d-ai-fab-icon {
                width: 24px;
                height: 24px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            .ci3d-ai-fab-dot {
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: #22c55e;
                box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.22);
                flex-shrink: 0;
                transition: box-shadow 0.25s ease;
            }
            .ci3d-ai-fab.is-open .ci3d-ai-fab-dot {
                box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.32);
            }

            /* === Backdrop === */
            .ci3d-ai-backdrop {
                position: fixed;
                inset: 0;
                z-index: 9999;
                background: rgba(15, 23, 42, 0.18);
                backdrop-filter: blur(4px);
                -webkit-backdrop-filter: blur(4px);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.24s ease;
            }
            .ci3d-ai-backdrop.open {
                opacity: 1;
                pointer-events: auto;
            }

            /* === Liquid Glass Block Chat Drawer === */
            .ci3d-ai-drawer {
                position: fixed;
                right: 18px;
                bottom: 18px;
                top: 76px;
                width: min(440px, calc(100vw - 36px));
                z-index: 10000;
                display: flex;
                flex-direction: column;
                border-radius: 26px;
                border: 1px solid rgba(255, 255, 255, 0.78);
                background: linear-gradient(160deg, rgba(255, 255, 255, 0.88) 0%, rgba(244, 247, 255, 0.82) 100%);
                color: #0f172a;
                font-family: 'Prompt', -apple-system, BlinkMacSystemFont, sans-serif;
                backdrop-filter: blur(26px) saturate(180%);
                -webkit-backdrop-filter: blur(26px) saturate(180%);
                box-shadow:
                    0 28px 64px -16px rgba(15, 23, 42, 0.24),
                    0 0 0 1px rgba(99, 102, 241, 0.10),
                    inset 0 1px 0 rgba(255, 255, 255, 0.95);
                opacity: 0;
                transform: translateY(18px) scale(0.97);
                pointer-events: none;
                transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, width 0.24s ease;
                overflow: hidden;
            }
            .ci3d-ai-drawer.open {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }
            .ci3d-ai-drawer.expanded {
                width: min(640px, calc(100vw - 36px));
            }
            [data-theme="dark"] .ci3d-ai-drawer {
                border-color: rgba(148, 163, 184, 0.22);
                background: linear-gradient(160deg, rgba(20, 23, 31, 0.90) 0%, rgba(15, 18, 25, 0.88) 100%);
                color: #f8fafc;
                box-shadow:
                    0 30px 70px -16px rgba(0, 0, 0, 0.68),
                    0 0 0 1px rgba(255, 255, 255, 0.06),
                    inset 0 1px 0 rgba(255, 255, 255, 0.08);
            }

            /* === Minimal Borderless Top-Right Controls (Open Top Canvas) === */
            .ci3d-ai-top-controls {
                display: flex;
                align-items: center;
                justify-content: flex-end;
                gap: 4px;
                padding: 10px 12px 2px;
                flex-shrink: 0;
            }
            .ci3d-ai-icon-btn {
                width: 30px;
                height: 30px;
                border-radius: 999px;
                border: 1px solid transparent;
                background: rgba(255, 255, 255, 0.45);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                color: #64748b;
                font-size: 13px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
            }
            .ci3d-ai-icon-btn:hover {
                background: rgba(255, 255, 255, 0.92);
                border-color: rgba(148, 163, 184, 0.28);
                color: #0f172a;
            }
            [data-theme="dark"] .ci3d-ai-icon-btn {
                background: rgba(30, 34, 44, 0.48);
                color: #94a3b8;
            }
            [data-theme="dark"] .ci3d-ai-icon-btn:hover {
                background: rgba(51, 56, 70, 0.86);
                border-color: rgba(148, 163, 184, 0.24);
                color: #f8fafc;
            }

            /* === Open Messages Area === */
            .ci3d-ai-body {
                flex: 1;
                overflow-y: auto;
                padding: 6px 16px 12px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                scroll-behavior: smooth;
                scrollbar-width: thin;
                scrollbar-color: rgba(148, 163, 184, 0.35) transparent;
            }
            .ci3d-ai-body::-webkit-scrollbar { width: 5px; }
            .ci3d-ai-body::-webkit-scrollbar-track { background: transparent; }
            .ci3d-ai-body::-webkit-scrollbar-thumb {
                background: rgba(148, 163, 184, 0.32);
                border-radius: 999px;
            }
            [data-theme="dark"] .ci3d-ai-body::-webkit-scrollbar-thumb {
                background: rgba(148, 163, 184, 0.24);
            }

            /* Subtle Bottom-Anchored Quick Prompts (Keeps Top Wide Open) */
            .ci3d-ai-prompts-dock {
                margin-top: auto;
                padding-top: 12px;
            }
            .ci3d-ai-chips {
                display: flex;
                flex-wrap: wrap;
                gap: 7px;
            }
            .ci3d-ai-chip {
                padding: 7px 12px;
                border-radius: 999px;
                border: 1px solid rgba(148, 163, 184, 0.28);
                background: rgba(255, 255, 255, 0.70);
                color: #334155;
                font-family: 'Prompt', sans-serif;
                font-size: 11.5px;
                font-weight: 400;
                cursor: pointer;
                transition: all 0.16s ease;
                text-align: left;
            }
            .ci3d-ai-chip:hover {
                background: rgba(255, 255, 255, 0.96);
                border-color: rgba(99, 102, 241, 0.42);
                color: #4f46e5;
            }
            [data-theme="dark"] .ci3d-ai-chip {
                background: rgba(38, 42, 54, 0.62);
                border-color: rgba(148, 163, 184, 0.20);
                color: #cbd5e1;
            }
            [data-theme="dark"] .ci3d-ai-chip:hover {
                background: rgba(52, 58, 74, 0.88);
                border-color: rgba(148, 163, 184, 0.36);
                color: #f8fafc;
            }

            /* Message Bubbles */
            .ci3d-ai-msg {
                display: flex;
                flex-direction: column;
                gap: 4px;
                max-width: 92%;
            }
            .ci3d-ai-msg.user {
                align-self: flex-end;
                align-items: flex-end;
            }
            .ci3d-ai-msg.assistant {
                align-self: flex-start;
                align-items: flex-start;
            }
            .ci3d-ai-bubble {
                padding: 10px 14px;
                border-radius: 18px;
                font-size: 13px;
                line-height: 1.55;
                font-weight: 400;
                word-break: break-word;
            }
            .ci3d-ai-msg.user .ci3d-ai-bubble {
                background: linear-gradient(135deg, #334155 0%, #0f172a 100%);
                color: #ffffff;
                border-bottom-right-radius: 6px;
                box-shadow: 0 6px 16px -6px rgba(15, 23, 42, 0.32);
            }
            [data-theme="dark"] .ci3d-ai-msg.user .ci3d-ai-bubble {
                background: rgba(55, 62, 78, 0.92);
                color: #f8fafc;
            }
            .ci3d-ai-msg.assistant .ci3d-ai-bubble {
                background: rgba(255, 255, 255, 0.84);
                border: 1px solid rgba(255, 255, 255, 0.92);
                color: #1e293b;
                border-bottom-left-radius: 6px;
                box-shadow: 0 4px 14px -6px rgba(15, 23, 42, 0.08);
            }
            [data-theme="dark"] .ci3d-ai-msg.assistant .ci3d-ai-bubble {
                background: rgba(34, 38, 49, 0.78);
                border-color: rgba(148, 163, 184, 0.16);
                color: #e2e8f0;
            }
            .ci3d-ai-bubble strong { font-weight: 500; }
            .ci3d-ai-bubble a {
                color: #2563eb;
                text-decoration: underline;
                text-underline-offset: 2px;
            }
            [data-theme="dark"] .ci3d-ai-bubble a { color: #93c5fd; }
            .ci3d-ai-bubble code {
                font-family: 'IBM Plex Mono', monospace;
                font-size: 11.5px;
                padding: 1px 5px;
                border-radius: 5px;
                background: rgba(148, 163, 184, 0.18);
            }

            .ci3d-ai-meta {
                display: flex;
                align-items: center;
                gap: 8px;
                font-size: 10.5px;
                color: #64748b;
                padding: 0 4px;
            }
            [data-theme="dark"] .ci3d-ai-meta { color: #94a3b8; }
            .ci3d-ai-copy-btn {
                border: none;
                background: transparent;
                color: inherit;
                font-family: 'Prompt', sans-serif;
                font-size: 10.5px;
                cursor: pointer;
                padding: 1px 5px;
                border-radius: 6px;
            }
            .ci3d-ai-copy-btn:hover {
                background: rgba(148, 163, 184, 0.18);
                color: #2563eb;
            }

            /* Typing Indicator */
            .ci3d-ai-typing {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 4px 2px;
            }
            .ci3d-ai-typing span {
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #6366f1;
                opacity: 0.4;
                animation: ci3dAiPulse 1.1s infinite ease-in-out;
            }
            .ci3d-ai-typing span:nth-child(2) { animation-delay: 0.18s; }
            .ci3d-ai-typing span:nth-child(3) { animation-delay: 0.36s; }
            @keyframes ci3dAiPulse {
                0%, 80%, 100% { transform: scale(0.8); opacity: 0.35; }
                40% { transform: scale(1.15); opacity: 1; }
            }

            /* === Bottom Pill Composer + Inline Model Selector (Dropup) === */
            .ci3d-ai-foot {
                padding: 4px 12px 11px;
                background: transparent;
                flex-shrink: 0;
            }
            .ci3d-ai-composer-wrap {
                position: relative;
            }
            .ci3d-ai-input-row {
                display: flex;
                align-items: flex-end;
                gap: 6px;
                min-height: 48px;
                padding: 6px 7px 6px 16px;
                border-radius: 26px;
                border: 1px solid rgba(148, 163, 184, 0.30);
                background: rgba(255, 255, 255, 0.92);
                box-shadow: 0 6px 20px -8px rgba(15, 23, 42, 0.12);
                transition: border-color 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
            }
            .ci3d-ai-input-row:focus-within {
                border-color: rgba(99, 102, 241, 0.55);
                box-shadow: 0 8px 24px -10px rgba(79, 70, 229, 0.22), 0 0 0 3px rgba(99, 102, 241, 0.10);
            }
            [data-theme="dark"] .ci3d-ai-input-row {
                background: rgba(46, 49, 58, 0.92);
                border-color: rgba(255, 255, 255, 0.10);
                box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.45);
            }
            [data-theme="dark"] .ci3d-ai-input-row:focus-within {
                border-color: rgba(255, 255, 255, 0.22);
                box-shadow: 0 8px 26px -8px rgba(0, 0, 0, 0.55);
            }
            .ci3d-ai-textarea {
                flex: 1;
                min-width: 0;
                min-height: 22px;
                max-height: 96px;
                resize: none;
                border: none;
                outline: none;
                background: transparent;
                color: #0f172a;
                font-family: 'Prompt', sans-serif;
                font-size: 13px;
                line-height: 1.45;
                padding: 6px 0;
                overflow-y: hidden;
                scrollbar-width: none;
            }
            .ci3d-ai-textarea::placeholder {
                color: #94a3b8;
            }
            .ci3d-ai-textarea::-webkit-scrollbar { display: none; }
            [data-theme="dark"] .ci3d-ai-textarea { color: #f8fafc; }
            [data-theme="dark"] .ci3d-ai-textarea::placeholder { color: #9ca3af; }

            .ci3d-ai-composer-right {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                flex-shrink: 0;
                padding-bottom: 1px;
            }

            /* Inline Model Selector inside Bottom Pill */
            .ci3d-ai-model-btn {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                height: 32px;
                padding: 0 9px;
                border-radius: 999px;
                border: none;
                background: transparent;
                color: #64748b;
                font-family: 'Prompt', sans-serif;
                font-size: 12px;
                font-weight: 400;
                cursor: pointer;
                transition: background 0.16s ease, color 0.16s ease;
                white-space: nowrap;
            }
            .ci3d-ai-model-btn:hover,
            .ci3d-ai-model-btn[aria-expanded="true"] {
                background: rgba(148, 163, 184, 0.15);
                color: #0f172a;
            }
            [data-theme="dark"] .ci3d-ai-model-btn {
                color: #a8b0bf;
            }
            [data-theme="dark"] .ci3d-ai-model-btn:hover,
            [data-theme="dark"] .ci3d-ai-model-btn[aria-expanded="true"] {
                background: rgba(255, 255, 255, 0.08);
                color: #f8fafc;
            }
            .ci3d-ai-chevron {
                display: inline-flex;
                align-items: center;
                opacity: 0.75;
                transition: transform 0.18s ease;
            }
            .ci3d-ai-model-btn[aria-expanded="true"] .ci3d-ai-chevron {
                transform: rotate(180deg);
            }

            /* Dropup Model Picker Popover (Anchored Above Bottom Pill) */
            .ci3d-ai-picker {
                position: absolute;
                bottom: calc(100% + 8px);
                right: 0;
                min-width: 235px;
                max-width: 100%;
                z-index: 30;
                padding: 6px;
                border-radius: 16px;
                border: 1px solid rgba(255, 255, 255, 0.85);
                background: rgba(255, 255, 255, 0.96);
                backdrop-filter: blur(22px) saturate(180%);
                -webkit-backdrop-filter: blur(22px) saturate(180%);
                box-shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.22), 0 0 0 1px rgba(148, 163, 184, 0.16);
                display: none;
            }
            .ci3d-ai-picker.open { display: block; }
            [data-theme="dark"] .ci3d-ai-picker {
                background: rgba(34, 38, 48, 0.97);
                border-color: rgba(255, 255, 255, 0.12);
                box-shadow: 0 20px 44px -12px rgba(0, 0, 0, 0.65);
            }
            .ci3d-ai-picker-list {
                display: flex;
                flex-direction: column;
                gap: 3px;
            }
            .ci3d-ai-picker-item {
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                text-align: left;
                padding: 8px 10px;
                border-radius: 11px;
                border: 1px solid transparent;
                background: transparent;
                color: inherit;
                font-family: 'Prompt', sans-serif;
                cursor: pointer;
                transition: background 0.15s ease, border-color 0.15s ease;
            }
            .ci3d-ai-picker-item:hover {
                background: rgba(148, 163, 184, 0.12);
            }
            .ci3d-ai-picker-item.selected {
                background: rgba(99, 102, 241, 0.10);
                border-color: rgba(99, 102, 241, 0.22);
            }
            [data-theme="dark"] .ci3d-ai-picker-item:hover {
                background: rgba(255, 255, 255, 0.06);
            }
            [data-theme="dark"] .ci3d-ai-picker-item.selected {
                background: rgba(255, 255, 255, 0.10);
                border-color: rgba(255, 255, 255, 0.14);
            }
            .ci3d-ai-pi-check {
                font-size: 12px;
                color: #4f46e5;
                flex-shrink: 0;
                opacity: 0;
            }
            .ci3d-ai-picker-item.selected .ci3d-ai-pi-check {
                opacity: 1;
            }
            [data-theme="dark"] .ci3d-ai-pi-check { color: #a5b4fc; }
            .ci3d-ai-pi-name {
                font-size: 12.5px;
                font-weight: 500;
                line-height: 1.3;
                display: flex;
                align-items: center;
                gap: 6px;
            }
            .ci3d-ai-pi-desc {
                font-size: 11px;
                color: #64748b;
                line-height: 1.35;
                margin-top: 2px;
            }
            [data-theme="dark"] .ci3d-ai-pi-desc { color: #9ca3af; }

            /* Circular Send Button */
            .ci3d-ai-send-btn {
                width: 34px;
                height: 34px;
                border-radius: 50%;
                border: none;
                background: #0f172a;
                color: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                flex-shrink: 0;
                transition: transform 0.15s ease, opacity 0.15s ease, background 0.15s ease;
            }
            .ci3d-ai-send-btn:hover { transform: scale(1.04); background: #1e293b; }
            .ci3d-ai-send-btn:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
            [data-theme="dark"] .ci3d-ai-send-btn {
                background: #ffffff;
                color: #0f172a;
            }
            [data-theme="dark"] .ci3d-ai-send-btn:hover {
                background: #e2e8f0;
            }

            .ci3d-ai-foot-hint {
                display: none;
                margin-top: 6px;
                padding: 0 6px;
                font-size: 10.5px;
                color: #d97706;
                text-align: center;
            }
            .ci3d-ai-foot-hint.warn {
                display: block;
                color: #d97706;
            }
            [data-theme="dark"] .ci3d-ai-foot-hint.warn {
                color: #fbbf24;
            }

            /* === APP AI (Zoho Login) Compact Glass Card & Handoff Banner === */
            .ci3d-ai-zoho-card {
                margin-bottom: 10px;
                padding: 12px 13px;
                border-radius: 16px;
                border: 1px solid rgba(99, 102, 241, 0.22);
                background: linear-gradient(145deg, rgba(255, 255, 255, 0.86), rgba(238, 242, 255, 0.72));
                backdrop-filter: blur(14px);
                -webkit-backdrop-filter: blur(14px);
                box-shadow: 0 8px 24px -12px rgba(79, 70, 229, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.9);
                display: flex;
                flex-direction: column;
                gap: 10px;
            }
            [data-theme="dark"] .ci3d-ai-zoho-card {
                border-color: rgba(129, 140, 248, 0.28);
                background: linear-gradient(145deg, rgba(49, 46, 129, 0.28), rgba(30, 41, 59, 0.62));
                box-shadow: 0 10px 26px -12px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08);
            }
            .ci3d-ai-zoho-head {
                display: flex;
                align-items: center;
                gap: 10px;
                min-width: 0;
            }
            .ci3d-ai-zoho-icon {
                width: 34px;
                height: 34px;
                border-radius: 11px;
                background: rgba(255, 255, 255, 0.9);
                border: 1px solid rgba(139, 92, 246, 0.24);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            [data-theme="dark"] .ci3d-ai-zoho-icon {
                background: rgba(255, 255, 255, 0.09);
                border-color: rgba(167, 139, 250, 0.3);
            }
            .ci3d-ai-zoho-copy {
                min-width: 0;
                flex: 1;
            }
            .ci3d-ai-zoho-title {
                font-size: 13px;
                font-weight: 500;
                color: #0f172a;
                line-height: 1.25;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            [data-theme="dark"] .ci3d-ai-zoho-title { color: #f8fafc; }
            .ci3d-ai-zoho-sub {
                font-size: 11px;
                color: #475569;
                line-height: 1.35;
                margin-top: 2px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            [data-theme="dark"] .ci3d-ai-zoho-sub { color: #cbd5e1; }
            .ci3d-ai-zoho-actions {
                display: flex;
                align-items: center;
                gap: 7px;
            }
            .ci3d-ai-zoho-primary {
                flex: 1;
                min-width: 0;
                height: 34px;
                padding: 0 12px;
                border-radius: 11px;
                border: none;
                background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #1d4ed8 100%);
                color: #ffffff;
                font-family: 'Prompt', sans-serif;
                font-size: 12px;
                font-weight: 500;
                white-space: nowrap;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 5px;
                box-shadow: 0 8px 20px -8px rgba(79, 70, 229, 0.55);
                transition: transform 0.14s ease, filter 0.14s ease;
            }
            .ci3d-ai-zoho-primary:hover {
                transform: translateY(-1px);
                filter: brightness(1.06);
            }
            .ci3d-ai-zoho-secondary {
                flex-shrink: 0;
                height: 34px;
                padding: 0 11px;
                border-radius: 11px;
                border: 1px solid rgba(99, 102, 241, 0.28);
                background: rgba(255, 255, 255, 0.8);
                color: #3730a3;
                font-family: 'Prompt', sans-serif;
                font-size: 11.5px;
                font-weight: 500;
                white-space: nowrap;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: background 0.14s ease, border-color 0.14s ease;
            }
            .ci3d-ai-zoho-secondary:hover {
                background: rgba(255, 255, 255, 0.98);
                border-color: rgba(79, 70, 229, 0.45);
            }
            [data-theme="dark"] .ci3d-ai-zoho-secondary {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(165, 180, 252, 0.28);
                color: #c7d2fe;
            }
            [data-theme="dark"] .ci3d-ai-zoho-secondary:hover {
                background: rgba(255, 255, 255, 0.14);
            }

            .ci3d-ai-zoho-banner {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 7px 10px;
                margin-bottom: 8px;
                border-radius: 11px;
                background: rgba(79, 70, 229, 0.09);
                border: 1px solid rgba(99, 102, 241, 0.2);
                font-size: 11px;
                line-height: 1.4;
                color: #312e81;
            }
            [data-theme="dark"] .ci3d-ai-zoho-banner {
                background: rgba(99, 102, 241, 0.18);
                border-color: rgba(165, 180, 252, 0.26);
                color: #e0e7ff;
            }
            .ci3d-ai-zoho-banner-link {
                flex-shrink: 0;
                padding: 4px 8px;
                border-radius: 8px;
                border: none;
                background: #4f46e5;
                color: #ffffff !important;
                font-family: 'Prompt', sans-serif;
                font-size: 10.5px;
                font-weight: 500;
                text-decoration: none !important;
                white-space: nowrap;
                cursor: pointer;
            }
            .ci3d-ai-zoho-banner-link:hover {
                background: #4338ca;
            }
            .ci3d-ai-zoho-top-btn.is-hidden {
                display: none;
            }

            /* === Mobile Responsive === */
            @media (max-width: 640px) {
                .ci3d-ai-zoho-card { padding: 10px 11px; gap: 8px; }
                .ci3d-ai-zoho-primary { font-size: 11.5px; padding: 0 10px; height: 32px; }
                .ci3d-ai-zoho-secondary { font-size: 11px; padding: 0 9px; height: 32px; }
                .ci3d-ai-fab {
                    right: 14px;
                    bottom: 14px;
                    height: 40px;
                    padding: 0 13px 0 10px;
                    font-size: 12.5px;
                }
                .ci3d-ai-drawer,
                .ci3d-ai-drawer.expanded {
                    top: 62px;
                    left: 10px;
                    right: 10px;
                    bottom: 10px;
                    width: auto;
                    border-radius: 22px;
                }
                #ci3dAiExpandBtn { display: none; }
                .ci3d-ai-body { padding: 4px 12px 10px; }
                .ci3d-ai-foot { padding: 4px 10px 10px; }
                .ci3d-ai-input-row { padding: 5px 6px 5px 13px; min-height: 44px; }
                .ci3d-ai-model-btn { font-size: 11.5px; padding: 0 7px; height: 30px; }
                .ci3d-ai-send-btn { width: 32px; height: 32px; }
                .ci3d-ai-textarea { font-size: 12.5px; }
            }
        `;
        document.head.appendChild(style);
    }

    function getQuickPrompts() {
        const slug = getCurrentProductSlug();
        const isEn = getLang() === 'en';
        const prodNameMap = {
            archicad: 'Archicad',
            gstarcad: 'GstarCAD',
            bluebeam: 'Bluebeam',
            solibri: 'Solibri',
            prota: 'ProtaStructure',
            'idea-statica': 'IDEA StatiCa',
            'primavera-p6': 'Primavera P6',
            render: 'RENDER',
            'foxit-tools': 'Foxit Tools',
            'site-around': 'Site Around',
            sketchup: 'SketchUp',
            matterport: 'Matterport',
            utilities: 'Utility Tools'
        };
        if (slug && prodNameMap[slug]) {
            const p = prodNameMap[slug];
            return isEn
                ? [`Compare ${p} plans`, `${p} download links`, `${p} sales brochures`, `${p} top FAQs`]
                : [`เปรียบเทียบรุ่น ${p}`, `ขอลิงก์ดาวน์โหลด ${p}`, `โบรชัวร์และข้อมูลขาย ${p}`, `คำถามที่พบบ่อย ${p}`];
        }
        return isEn
            ? ['Compare Archicad Studio vs Collaborate', 'List all 13 products', 'Render software options', 'TeamViewer / Utilities download']
            : ['เปรียบเทียบ Archicad Studio vs Collaborate', 'มีซอฟต์แวร์อะไรบ้าง', 'รวมโปรแกรม Render', 'ขอลิงก์ TeamViewer / PicPick'];
    }

    function buildWidget() {
        if (document.getElementById('ci3dAiFab')) return;
        injectStyles();

        const fabLogo = createAppAiLogoSvg('ci3dAppAiGradFab', 22);

        // Floating Trigger Button (Original APP AI Logo)
        const fab = document.createElement('button');
        fab.id = 'ci3dAiFab';
        fab.type = 'button';
        fab.className = 'ci3d-ai-fab';
        fab.setAttribute('aria-label', 'เปิดแชต APP AI');
        fab.innerHTML = `<span class="ci3d-ai-fab-icon">${fabLogo}</span><span>APP AI</span><span class="ci3d-ai-fab-dot" aria-hidden="true"></span>`;

        // Backdrop
        const backdrop = document.createElement('div');
        backdrop.id = 'ci3dAiBackdrop';
        backdrop.className = 'ci3d-ai-backdrop';

        // Glass Block Drawer (Open Chat Area Top + Bottom Pill Composer with Model Selector)
        const drawer = document.createElement('aside');
        drawer.id = 'ci3dAiDrawer';
        drawer.className = 'ci3d-ai-drawer';
        drawer.setAttribute('role', 'dialog');
        drawer.setAttribute('aria-label', 'APP AI');
        drawer.innerHTML = `
            <div class="ci3d-ai-top-controls">
                <button type="button" id="ci3dAiZohoTopBtn" class="ci3d-ai-icon-btn ci3d-ai-zoho-top-btn" title="เปิดหน้าต่าง APP AI (Zoho)">↗</button>
                <button type="button" id="ci3dAiClearBtn" class="ci3d-ai-icon-btn" title="ล้างแชต">↺</button>
                <button type="button" id="ci3dAiExpandBtn" class="ci3d-ai-icon-btn" title="ขยาย/ย่อหน้าต่าง">↔</button>
                <button type="button" id="ci3dAiCloseBtn" class="ci3d-ai-icon-btn" title="ปิด">✕</button>
            </div>

            <div id="ci3dAiBody" class="ci3d-ai-body"></div>

            <div id="ci3dAiFoot" class="ci3d-ai-foot">
                <div class="ci3d-ai-composer-wrap">
                    <div id="ci3dAiPicker" class="ci3d-ai-picker" role="listbox"></div>
                    <div class="ci3d-ai-input-row">
                        <textarea id="ci3dAiInput" class="ci3d-ai-textarea" rows="1" placeholder="พิมพ์คำถาม..."></textarea>
                        <div class="ci3d-ai-composer-right">
                            <button type="button" id="ci3dAiModelBtn" class="ci3d-ai-model-btn" aria-haspopup="listbox" aria-expanded="false" title="เลือกโมเดล">
                                <span id="ci3dAiModelLabel" class="ci3d-ai-model-label">APP AI</span>
                                <span class="ci3d-ai-chevron" aria-hidden="true">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                                </span>
                            </button>
                            <button type="button" id="ci3dAiSendBtn" class="ci3d-ai-send-btn" aria-label="ส่งข้อความ">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
                            </button>
                        </div>
                    </div>
                </div>
                <div id="ci3dAiFootHint" class="ci3d-ai-foot-hint" aria-live="polite"></div>
            </div>
        `;

        document.body.appendChild(fab);
        document.body.appendChild(backdrop);
        document.body.appendChild(drawer);

        const modelBtn = document.getElementById('ci3dAiModelBtn');
        const modelLabel = document.getElementById('ci3dAiModelLabel');
        const pickerEl = document.getElementById('ci3dAiPicker');
        const bodyEl = document.getElementById('ci3dAiBody');
        const footHintEl = document.getElementById('ci3dAiFootHint');
        const inputEl = document.getElementById('ci3dAiInput');
        const sendBtn = document.getElementById('ci3dAiSendBtn');
        const zohoTopBtn = document.getElementById('ci3dAiZohoTopBtn');

        function isAppAiZohoMode() {
            const cfg = loadChatConfig();
            const m = getActiveModel();
            return m.provider === 'app-ai' && !cfg.appAiEndpoint;
        }

        function flashTextOnlyNotice() {
            if (!footHintEl) return;
            footHintEl.textContent = t(
                'รองรับเฉพาะข้อความเท่านั้น ไม่รองรับรูปภาพ ไฟล์ หรือเสียง',
                'Text only — images, files, and voice are not supported'
            );
            footHintEl.classList.add('warn');
            clearTimeout(noticeTimer);
            noticeTimer = setTimeout(() => {
                footHintEl.textContent = '';
                footHintEl.classList.remove('warn');
            }, 2600);
        }

        function updateModelHeader() {
            const m = getActiveModel();
            const zohoMode = isAppAiZohoMode();
            modelLabel.textContent = m.name;
            inputEl.placeholder = t('พิมพ์คำถาม...', 'Ask anything...');
            if (zohoTopBtn) {
                zohoTopBtn.classList.toggle('is-hidden', m.provider !== 'app-ai');
                zohoTopBtn.title = t('เปิดหน้าต่าง APP AI (ล็อกอิน Zoho)', 'Open APP AI window (Zoho login)');
            }
        }

        function renderModelPicker() {
            const isEn = getLang() === 'en';
            const active = getActiveModel();
            const cfg = loadChatConfig();

            pickerEl.innerHTML = `<div class="ci3d-ai-picker-list">${MODELS.map(m => {
                const isSel = m.id === active.id;
                let desc = isEn ? m.descEn : m.descTh;
                if (m.provider === 'app-ai' && !cfg.appAiEndpoint) {
                    desc = isEn ? 'APP AI chat via Zoho login' : 'ใช้งานแชต APP AI ผ่านล็อกอิน Zoho';
                }
                return `
                    <button type="button" class="ci3d-ai-picker-item ${isSel ? 'selected' : ''}" data-model-id="${esc(m.id)}" role="option" aria-selected="${isSel ? 'true' : 'false'}">
                        <div>
                            <div class="ci3d-ai-pi-name">${esc(m.name)}</div>
                            <div class="ci3d-ai-pi-desc">${esc(desc)}</div>
                        </div>
                        <span class="ci3d-ai-pi-check" aria-hidden="true">✓</span>
                    </button>
                `;
            }).join('')}</div>`;

            pickerEl.querySelectorAll('[data-model-id]').forEach(optBtn => {
                optBtn.addEventListener('click', () => {
                    const id = optBtn.getAttribute('data-model-id');
                    saveSelectedModel(id);
                    closePicker();
                    updateModelHeader();
                    renderMessages();
                });
            });
        }

        function openPicker() {
            renderModelPicker();
            isPickerOpen = true;
            pickerEl.classList.add('open');
            modelBtn.setAttribute('aria-expanded', 'true');
        }

        function closePicker() {
            isPickerOpen = false;
            pickerEl.classList.remove('open');
            modelBtn.setAttribute('aria-expanded', 'false');
        }

        function renderMessages() {
            const curModel = getActiveModel();
            const isEn = getLang() === 'en';
            const prompts = getQuickPrompts();
            const zohoMode = isAppAiZohoMode();

            let html = '';
            if (!messages.length) {
                const zohoCardHtml = zohoMode ? `
                    <div class="ci3d-ai-zoho-card">
                        <div class="ci3d-ai-zoho-head">
                            <div class="ci3d-ai-zoho-icon">${createAppAiLogoSvg('ci3dAppAiGradZohoCard', 20)}</div>
                            <div class="ci3d-ai-zoho-copy">
                                <div class="ci3d-ai-zoho-title">APP AI · Zoho</div>
                                <div class="ci3d-ai-zoho-sub">${isEn ? 'Sign in with Zoho for APP AI chat' : 'ล็อกอิน Zoho เพื่อใช้แชต APP AI'}</div>
                            </div>
                        </div>
                        <div class="ci3d-ai-zoho-actions">
                            <button type="button" class="ci3d-ai-zoho-primary" data-zoho-open="login">${isEn ? 'Sign in' : 'เข้าสู่ระบบ'}</button>
                        </div>
                    </div>
                ` : '';

                html += `
                    <div class="ci3d-ai-prompts-dock">
                        ${zohoCardHtml}
                        <div class="ci3d-ai-chips">
                            ${prompts.map(p => `<button type="button" class="ci3d-ai-chip" data-prompt="${esc(p)}">${esc(p)}</button>`).join('')}
                        </div>
                    </div>
                `;
            }

            messages.forEach((m, idx) => {
                if (m.role === 'user') {
                    html += `
                        <div class="ci3d-ai-msg user">
                            <div class="ci3d-ai-bubble">${esc(m.text).replace(/\n/g, '<br>')}</div>
                        </div>
                    `;
                } else {
                    let zohoBannerHtml = '';
                    if (!m.loading && m.zohoHandoff) {
                        const zh = m.zohoHandoff;
                        if (zh.blocked) {
                            zohoBannerHtml = `
                                <div class="ci3d-ai-zoho-banner">
                                    <span>${isEn ? 'Question copied — open APP AI (Zoho) to paste' : 'คัดลอกคำถามแล้ว กดเปิดหน้าต่าง APP AI (Zoho) เพื่อวาง'}</span>
                                    <a class="ci3d-ai-zoho-banner-link" href="${esc(zh.url)}" target="_blank" rel="noopener">${isEn ? 'Open ↗' : 'เปิด ↗'}</a>
                                </div>
                            `;
                        } else {
                            zohoBannerHtml = `
                                <div class="ci3d-ai-zoho-banner">
                                    <span>${isEn ? 'Opened APP AI (Zoho) & copied question — paste (Ctrl+V)' : 'เปิด APP AI (Zoho) และคัดลอกคำถามแล้ว · กดวาง (Ctrl+V)'}</span>
                                    <button type="button" class="ci3d-ai-zoho-banner-link" data-zoho-open="chat">${isEn ? 'Focus ↗' : 'สลับจอ ↗'}</button>
                                </div>
                            `;
                        }
                    }

                    html += `
                        <div class="ci3d-ai-msg assistant">
                            <div class="ci3d-ai-bubble">
                                ${m.loading ? '<div class="ci3d-ai-typing"><span></span><span></span><span></span></div>' : (zohoBannerHtml + formatRichText(m.text))}
                            </div>
                            ${m.loading ? '' : `
                                <div class="ci3d-ai-meta">
                                    <span>${esc(m.modelName || curModel.name)}</span>
                                    ${m.zohoHandoff ? `<button type="button" class="ci3d-ai-copy-btn" data-copy-q-idx="${idx}">${isEn ? 'Copy prompt' : 'คัดลอกคำถาม'}</button>` : ''}
                                    <button type="button" class="ci3d-ai-copy-btn" data-copy-idx="${idx}">${isEn ? 'Copy' : 'คัดลอก'}</button>
                                    ${m.provider === 'app-ai' ? `<button type="button" class="ci3d-ai-copy-btn" data-zoho-open="chat">${isEn ? 'APP AI (Zoho) ↗' : 'เปิด APP AI (Zoho) ↗'}</button>` : ''}
                                </div>
                            `}
                        </div>
                    `;
                }
            });

            bodyEl.innerHTML = html;
            bodyEl.scrollTop = bodyEl.scrollHeight;

            bodyEl.querySelectorAll('[data-prompt]').forEach(btn => {
                btn.addEventListener('click', () => sendQuery(btn.getAttribute('data-prompt')));
            });
            bodyEl.querySelectorAll('[data-zoho-open]').forEach(btn => {
                btn.addEventListener('click', () => openAppAiZohoWindow(btn.getAttribute('data-zoho-open') || 'chat'));
            });
            bodyEl.querySelectorAll('[data-copy-q-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-copy-q-idx'), 10);
                    const msg = messages[idx];
                    if (!msg || !msg.zohoHandoff) return;
                    copyTextSilently(msg.zohoHandoff.query);
                    const prev = btn.textContent;
                    btn.textContent = getLang() === 'en' ? 'Copied ✓' : 'คัดลอกแล้ว ✓';
                    setTimeout(() => { btn.textContent = prev; }, 1400);
                });
            });
            bodyEl.querySelectorAll('[data-copy-idx]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.getAttribute('data-copy-idx'), 10);
                    const msg = messages[idx];
                    if (!msg) return;
                    const plain = (msg.text || '').replace(/\*\*/g, '');
                    copyTextSilently(plain);
                    const prev = btn.textContent;
                    btn.textContent = getLang() === 'en' ? 'Copied ✓' : 'คัดลอกแล้ว ✓';
                    setTimeout(() => { btn.textContent = prev; }, 1400);
                });
            });
        }

        async function sendQuery(rawText) {
            const query = String(rawText || '').trim();
            if (!query || isSending) return;
            closePicker();

            const cfg = loadChatConfig();
            const model = getActiveModel();
            const zohoHandoffMode = (model.provider === 'app-ai' && !cfg.appAiEndpoint);
            let zohoHandoff = null;

            // Open docked Zoho APP AI window synchronously inside user gesture so popups are never blocked
            if (zohoHandoffMode) {
                const copied = copyTextSilently(query);
                const popupRes = openAppAiZohoWindow('chat');
                zohoHandoff = {
                    query,
                    copied,
                    blocked: Boolean(popupRes && popupRes.blocked),
                    url: (popupRes && popupRes.url) || getAppAiPortalUrl()
                };
            }

            messages.push({ role: 'user', text: query });
            const pendingIdx = messages.length;
            messages.push({ role: 'assistant', loading: true, modelName: model.name });
            isSending = true;
            sendBtn.disabled = true;
            inputEl.value = '';
            inputEl.style.height = 'auto';
            inputEl.style.overflowY = 'hidden';
            renderMessages();

            try {
                const kb = await loadKnowledge();
                if (model.provider === 'app-ai') {
                    let replyText = '';
                    if (cfg.appAiEndpoint) {
                        try {
                            replyText = await callAppAiAgent(cfg, query);
                        } catch (liveErr) {
                            const fallback = answerWithAppAi(query, kb);
                            replyText = fallback + '\n\n' + t(
                                '(เชื่อมต่อ APP AI ไม่สำเร็จชั่วคราว แสดงคำตอบจากฐานข้อมูลเว็บแทนค่ะ)',
                                '(APP AI live connection temporarily unavailable; showing catalog answer instead.)'
                            );
                        }
                    } else {
                        replyText = answerWithAppAi(query, kb);
                    }
                    messages[pendingIdx] = {
                        role: 'assistant',
                        text: replyText,
                        modelName: model.name,
                        provider: 'app-ai',
                        zohoHandoff: zohoHandoff
                    };
                } else if (!isModelReady(cfg, model)) {
                    messages[pendingIdx] = {
                        role: 'assistant',
                        text: t(
                            'ขณะนี้ระบบแชตยังไม่พร้อมให้บริการชั่วคราว กรุณาลองใหม่อีกครั้งภายหลังค่ะ',
                            'Chat is temporarily unavailable. Please try again later.'
                        ),
                        modelName: model.name,
                        provider: model.provider,
                        isSystemError: true
                    };
                } else {
                    const replyText = await callGemini(model, cfg, query, kb);
                    messages[pendingIdx] = {
                        role: 'assistant',
                        text: replyText,
                        modelName: model.name,
                        provider: model.provider
                    };
                }
            } catch (err) {
                try { console.warn('[CI3D AI]', model.id, err && err.status, err && err.message); } catch (e) {}
                const errMsg = String(err && err.message || '');
                const errStatus = Number(err && err.status || 0);
                let friendlyTh = 'ไม่สามารถเชื่อมต่อระบบได้ชั่วคราว กรุณาลองใหม่อีกครั้งค่ะ';
                let friendlyEn = 'Unable to reach the assistant right now. Please try again shortly.';
                if (errStatus === 429 || /quota|rate|resource_exhausted/i.test(errMsg)) {
                    friendlyTh = 'โควต้าการใช้งานเต็มชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้งค่ะ';
                    friendlyEn = 'Usage quota reached temporarily. Please wait a moment and try again.';
                } else if (errStatus === 400 || errStatus === 401 || errStatus === 403 || /key not valid|permission|referrer|unauthorized|forbidden/i.test(errMsg)) {
                    friendlyTh = 'สิทธิ์การเชื่อมต่อไม่ถูกต้องหรือถูกจำกัด กรุณาตรวจสอบการตั้งค่าระบบอีกครั้งค่ะ';
                    friendlyEn = 'Connection credentials are invalid or restricted. Please verify the configuration.';
                } else if (errStatus === 404) {
                    friendlyTh = 'ไม่พบรุ่นโมเดลที่พร้อมใช้งาน กรุณาตรวจสอบการตั้งค่าระบบอีกครั้งค่ะ';
                    friendlyEn = 'No active model is available for this setup. Please verify the configuration.';
                } else if (errStatus === 500 || errStatus === 502 || errStatus === 503) {
                    friendlyTh = 'เซิร์ฟเวอร์ AI หนาแน่นชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้งค่ะ';
                    friendlyEn = 'The AI server is temporarily busy. Please wait a moment and try again.';
                }
                messages[pendingIdx] = {
                    role: 'assistant',
                    text: t(friendlyTh, friendlyEn),
                    modelName: model.name,
                    isSystemError: true
                };
            } finally {
                isSending = false;
                sendBtn.disabled = false;
                renderMessages();
                setTimeout(() => inputEl.focus(), 40);
            }
        }

        function openDrawer(initialQuery) {
            isOpen = true;
            drawer.classList.add('open');
            backdrop.classList.add('open');
            fab.classList.add('is-open');
            updateModelHeader();
            renderMessages();
            loadKnowledge();
            if (initialQuery && String(initialQuery).trim()) {
                sendQuery(initialQuery);
            } else {
                setTimeout(() => inputEl.focus(), 120);
            }
        }

        function closeDrawer() {
            isOpen = false;
            closePicker();
            drawer.classList.remove('open');
            backdrop.classList.remove('open');
            fab.classList.remove('is-open');
        }

        // Strict text-only enforcement: block file/image drop & image paste
        drawer.addEventListener('dragover', (e) => {
            if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
                e.preventDefault();
            }
        });
        drawer.addEventListener('drop', (e) => {
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                e.preventDefault();
                flashTextOnlyNotice();
            }
        });
        inputEl.addEventListener('paste', (e) => {
            const cd = e.clipboardData || window.clipboardData;
            if (!cd) return;
            const hasFiles = cd.files && cd.files.length > 0;
            const hasMediaItem = cd.items && Array.from(cd.items).some(it => it.kind === 'file');
            const plainText = cd.getData('text/plain');
            if ((hasFiles || hasMediaItem) && !plainText) {
                e.preventDefault();
                flashTextOnlyNotice();
            } else if (hasFiles || hasMediaItem) {
                e.preventDefault();
                const start = inputEl.selectionStart || 0;
                const end = inputEl.selectionEnd || 0;
                inputEl.value = inputEl.value.slice(0, start) + plainText + inputEl.value.slice(end);
                inputEl.selectionStart = inputEl.selectionEnd = start + plainText.length;
                inputEl.dispatchEvent(new Event('input'));
                flashTextOnlyNotice();
            }
        });

        // Events
        fab.addEventListener('click', () => openDrawer());
        backdrop.addEventListener('click', closeDrawer);
        if (zohoTopBtn) {
            zohoTopBtn.addEventListener('click', () => openAppAiZohoWindow('chat'));
        }
        document.getElementById('ci3dAiCloseBtn').addEventListener('click', closeDrawer);
        document.getElementById('ci3dAiExpandBtn').addEventListener('click', () => {
            isExpanded = !isExpanded;
            drawer.classList.toggle('expanded', isExpanded);
        });
        document.getElementById('ci3dAiClearBtn').addEventListener('click', () => {
            messages = [];
            appAiConversationId = '';
            renderMessages();
        });

        modelBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isPickerOpen) closePicker();
            else openPicker();
        });
        drawer.addEventListener('click', (e) => {
            if (isPickerOpen && !pickerEl.contains(e.target) && !modelBtn.contains(e.target)) {
                closePicker();
            }
        });

        sendBtn.addEventListener('click', () => sendQuery(inputEl.value));
        inputEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuery(inputEl.value);
            }
        });
        inputEl.addEventListener('input', () => {
            inputEl.style.height = 'auto';
            inputEl.style.height = Math.min(96, inputEl.scrollHeight) + 'px';
            inputEl.style.overflowY = inputEl.scrollHeight > 96 ? 'auto' : 'hidden';
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (isPickerOpen) closePicker();
                else if (isOpen) closeDrawer();
            }
        });

        window.addEventListener('storage', (e) => {
            if (e.key === 'ci3d-lang' || e.key === CHAT_CFG_KEY || e.key === API_CFG_KEY || e.key === ADMIN_OV_KEY) {
                updateModelHeader();
                if (isOpen) renderMessages();
            }
        });
        window.addEventListener('ci3d:langchange', () => {
            updateModelHeader();
            if (isOpen) renderMessages();
        });

        // Public API hooks
        window.openAppAiChat = openDrawer;
        window.openAppAiDrawer = openDrawer;
        window.closeAppAiDrawer = closeDrawer;
        window.openAppAiPopup = openExternalBuddyPopup;
        window.CI3D_AI_MODELS = MODELS;

        updateModelHeader();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildWidget);
    } else {
        buildWidget();
    }
})();
