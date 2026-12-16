/* CI-3D shared text client for the chat, search and Admin connection tests. */
(() => {
    'use strict';
    const defaultPortal = 'https://ai.applicad.app/chat/agent/229';
    const primary = 'gemini-flash-lite-latest';
    const fallback = [primary, 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
    const base = 'https://generativelanguage.googleapis.com/v1beta/models';
    const previewKey = 'ci3d_portal_preview_v1';

    function stored(key) {
        try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
    }
    function portal(url) {
        try {
            const u = new URL(url);
            if (u.protocol !== 'https:' || u.username || u.password ||
                u.hostname === 'app-ai.applicadthai.com' ||
                (u.hostname === 'ai.applicad.app' && u.pathname === '/')) return defaultPortal;
            return u.href;
        } catch { return defaultPortal; }
    }

    // Preview only the portal on this browser. Expire when the published URL changes.
    function previewPortal(url) {
        try {
            const current = window.CI3D_ADMIN_OVERRIDES?.appAiConfig?.buddyUrl;
            if (!url || portal(url) === portal(current)) localStorage.removeItem(previewKey);
            else localStorage.setItem(previewKey, JSON.stringify({
                url: portal(url), base: portal(current), until: Date.now() + 3600000
            }));
        } catch {}
    }

    function config() {
        const pub = window.CI3D_ADMIN_OVERRIDES?.appAiConfig || {};
        const chat = stored('ci3d_app_ai_chat_cfg_v2');
        const old = stored('ci3d_app_ai_config_v1');
        const preview = stored(previewKey);
        const activePreview = preview.until > Date.now() && preview.base === portal(pub.buddyUrl);
        const buddyUrl = portal(activePreview ? preview.url : pub.buddyUrl || window.CI3D_BUDDY_CONNECT_URL);
        const localEndpoint = (chat.appAiEndpoint || (old.provider === 'app-ai' && old.endpoint) || '').trim();
        const appAiEndpoint = String(pub.appAiEndpoint ?? localEndpoint).trim();
        const localToken = chat.appAiApiKey || (old.provider === 'app-ai' && old.apiKey) || '';
        return {
            buddyUrl,
            customEndpoint: String(pub.proxyUrl ?? chat.customEndpoint ?? '').trim(),
            geminiKey: sanitizeApiKey(chat.geminiKey || (old.provider === 'gemini' && old.apiKey) || ''),
            appAiEndpoint,
            // Never forward an existing private credential to a different published URL.
            appAiApiKey: appAiEndpoint && appAiEndpoint === localEndpoint ? sanitizeApiKey(localToken) : '',
            appAiAgentId: pub.appAiAgentId || chat.appAiAgentId || extractAgentIdFromUrl(buddyUrl) || '229',
            appAiFormat: pub.appAiFormat || chat.appAiFormat || 'auto'
        };
    }

    function failure(status, message) {
        return Object.assign(new Error(message || 'HTTP ' + status), { status });
    }

    // Keep the timeout active through the response body, including a stalled stream.
    async function request(url, options, ms = 8000) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), ms);
        try {
            const response = await fetch(url, { ...options, redirect: 'error', cache: 'no-store', signal: controller.signal });
            const raw = await response.text();
            let data = {};
            try { data = JSON.parse(raw) || {}; } catch {}
            if (!response.ok) throw failure(response.status, data.error?.message || data.message || data.error);
            return { data, raw, type: response.headers.get('content-type') || '' };
        } catch (e) {
            if (controller.signal.aborted) throw failure(408, 'หมดเวลารอคำตอบจาก AI กรุณาลองใหม่อีกครั้ง');
            throw e;
        } finally { clearTimeout(timer); }
    }

    function post(url, body, headers, ms) {
        if (new URL(url).protocol !== 'https:') throw failure(400, 'กรุณาใช้ HTTPS สำหรับการเชื่อมต่อ AI');
        return request(url, {
            method: 'POST', headers: { 'Content-Type': 'application/json', ...headers },
            body: JSON.stringify(body)
        }, ms);
    }

    function blocked(e) {
        return [401,403].includes(e.status) || (e.status === 400 && /api.?key|permission/i.test(e.message));
    }

    async function discover(key) {
        try {
            const { data } = await request(base + '?pageSize=100', { headers: { 'x-goog-api-key': key } }, 2500);
            const names = (data.models || [])
                .filter(m => m.supportedGenerationMethods?.includes('generateContent'))
                .map(m => String(m.name).replace(/^models\//, ''))
                .filter(n => /^gemini-[\w.-]*flash/i.test(n) &&
                    !/image|veo|tts|audio|live|vision|embedding|robotics|computer-use|native|video|experimental|deep-research/i.test(n));
            const score = n => (n === primary ? 1000 : 0) + (n.includes('lite') ? 200 : 0)
                + (/preview|exp/.test(n) ? 0 : 80) + (n.includes('latest') ? 40 : 0)
                + (parseFloat(n.slice(7)) || 0);
            return names.sort((a,b) => score(b) - score(a));
        } catch (e) {
            if (blocked(e)) throw e;
            return [];
        }
    }

    async function gemini({ key, proxy, system, history = [], query, temperature = 0.35, maxTokens = 2048, web = false }) {
        const deadline = Date.now() + 20000;
        const remaining = () => {
            const time = deadline - Date.now();
            if (time <= 0) throw failure(408, 'หมดเวลารอคำตอบจาก AI');
            return Math.min(8000, time);
        };
        const messages = [...history, { role: 'user', content: query }];
        if (proxy) {
            const turns = system ? [{ role: 'system', content: system }, ...messages] : messages;
            // Team Proxy handles model discovery and multi-model fallback server-side;
            // give it enough budget (up to 18s) so the browser never cancels mid-fallback.
            const { data } = await post(proxy, { model: primary, temperature, max_tokens: maxTokens, messages: turns }, {}, 18000);
            const { text } = extractAiReplyFromJson(data);
            if (!text) throw failure(502, 'Proxy ไม่ส่งข้อความตอบกลับ');
            return { text, model: data.model || primary };
        }
        if (!key) throw failure(400, 'ยังไม่ได้ตั้งค่า Gemini');
        const discovered = await discover(key);
        const models = [...new Set([...discovered, ...fallback])].slice(0, 4);
        const contents = messages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }]
        }));
        const body = { contents, generationConfig: { temperature, maxOutputTokens: maxTokens } };
        if (system) body.systemInstruction = { parts: [{ text: system }] };
        if (web) body.tools = [{ google_search: {} }];
        let lastError;
        for (const model of models) {
            const send = () => post(base + '/' + encodeURIComponent(model) + ':generateContent',
                body, { 'x-goog-api-key': key }, remaining());
            try {
                let response;
                try { response = await send(); }
                catch (e) {
                    if (blocked(e)) throw e;
                    if (body.tools && [400,429].includes(e.status)) {
                        delete body.tools;
                    } else if (body.systemInstruction && e.status === 400 && /system_?instruction/i.test(e.message)) {
                        delete body.systemInstruction;
                        contents[0].parts[0].text = system + '\n\n' + contents[0].parts[0].text;
                    } else throw e;
                    response = await send();
                }
                const { text } = extractAiReplyFromJson(response.data);
                if (text) return { text, model };
                if (response.data.promptFeedback?.blockReason || response.data.candidates?.[0]?.finishReason === 'SAFETY')
                    throw failure(422, 'โมเดลไม่สามารถตอบคำถามนี้ได้');
                throw failure(502, 'โมเดลไม่ส่งข้อความตอบกลับ');
            } catch (e) {
                if (blocked(e) || ![400,404,408,429,500,502,503,504].includes(e.status)) throw e;
                if (!lastError || e.status === 429 || (lastError.status !== 429 && e.status !== 404)) lastError = e;
                if (Date.now() >= deadline) break;
            }
        }
        throw lastError || failure(503, 'ไม่สามารถเชื่อมต่อ Gemini ได้');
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
        if (!obj || obj.error) return { text: '', conversationId: '' };
        const convId = obj.conversation_id || obj.conversationId || obj.topic_id || obj.topicId || obj.session_id || obj.sessionId || obj.thread_id || (obj.data && (obj.data.conversation_id || obj.data.topic_id || obj.data.session_id)) || '';
        let text = '';
        if (typeof obj === 'string') {
            text = obj;
        } else if (obj.choices && obj.choices[0]) {
            const c0 = obj.choices[0];
            text = (c0.message && c0.message.content) || (c0.delta && c0.delta.content) || c0.text || '';
        } else if (obj.candidates && obj.candidates[0] && obj.candidates[0].content && obj.candidates[0].content.parts) {
            text = obj.candidates[0].content.parts.filter(p=>p && !p.thought).map(p => p.text || '').join('\n');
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
                return res;
            } catch (e) { return { text: "", conversationId: "" }; }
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

        if (contentType?.includes('text/event-stream')) return {text:'',conversationId:''};
        // Plain text fallback (guard against accidentally returning full HTML error pages)
        if (!/^<!doctype html|^<html/i.test(trimmed)) {
            return { text: trimmed, conversationId: '' };
        }
        return { text: '', conversationId: '' };
    }

    async function agent(cfg, query, historyTurns = [], appAiConversationId = '') {
        const endpoint = cfg.appAiEndpoint;
        if (!endpoint) throw new Error('APPAI_ENDPOINT_MISSING');

        const agentId = cfg.appAiAgentId || '229';
        const fmt = cfg.appAiFormat || 'auto';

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

        const { raw, type } = await post(endpoint, payload, headers, 20000);
        const result = parseAppAiResponseBody(raw, type);
        if (!result.text) throw failure(502, 'APP AI ไม่ส่งข้อความตอบกลับ');
        return result;
    }

    window.CI3DAi = Object.freeze({ config, portal, previewPortal, primary, gemini, agent, post });
})();
