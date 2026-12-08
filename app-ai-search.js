/* =====================================================================
   CI-3D TOOLS — APP.AI Smart Search & Assistant Engine (Homepage)
   Indexes all 10 products (Downloads, Sub-Versions, Trials, Docs, Sales,
   100 FAQs + live Admin overrides), connects directly to AppliCAD APP.AI
   (https://ai.applicad.app/), and supports optional Live AI API mode
   (APP.AI / OpenAI-compatible or Gemini API stored locally in browser).
   ===================================================================== */
(function () {
    'use strict';

    const DEFAULT_APPAI_URL = 'https://ai.applicad.app/';
    const LIVE_KNOWLEDGE_API = 'https://ci-3dteam.github.io/CI-Site-tool/api/knowledge.json';
    const API_CFG_KEY = 'ci3d_app_ai_config_v1';
    const ADMIN_OV_KEY = 'ci3d_admin_overrides_v3';

    const LOGO_SVGS = {
        pdf: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#DC2626"/><path d="M24 2v8a2 2 0 0 0 2 2h12" fill="rgba(255,255,255,0.22)"/><text x="20" y="25.5" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="11.5" font-weight="800">PDF</text></svg>',
        word: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#2B579A"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#1E4079"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14" font-weight="800">W</text></svg>',
        excel: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#1D6F42"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#14532D"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14.5" font-weight="800">X</text></svg>',
        ppt: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#D24726"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#A93319"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14.5" font-weight="800">P</text></svg>',
        cm: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#334155"/><text x="20" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="12" font-weight="800">CM</text></svg>',
        web: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#4F46E5"/><circle cx="20" cy="20" r="10.5" fill="none" stroke="#FFFFFF" stroke-width="2"/><ellipse cx="20" cy="20" rx="5" ry="10.5" fill="none" stroke="#FFFFFF" stroke-width="1.8"/><line x1="9.5" y1="20" x2="30.5" y2="20" stroke="#FFFFFF" stroke-width="1.8"/></svg>',
        folder: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#0D9488"/><path d="M10 14a2 2 0 0 1 2-2h5.2l2.1 2.5H28a2 2 0 0 1 2 2V26a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V14z" fill="#FFFFFF"/></svg>',
        video: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#EF4444"/><polygon points="16.5,13 28,20 16.5,27" fill="#FFFFFF"/></svg>',
        key: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#2563EB"/><circle cx="15.5" cy="20" r="5" fill="none" stroke="#FFFFFF" stroke-width="2.4"/><path d="M20.5 20H30M26.5 20v4M29.5 20v3" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></svg>',
        faq: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#7C3AED"/><text x="20" y="25.5" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14" font-weight="800">?</text></svg>'
    };

    const SYNONYMS = {
        'archicad': ['bim', 'สถาปัตย์', 'สถาปัตยกรรม', 'ออกแบบ', 'อาคาร', 'ifc', 'แปลน', 'graphisoft', 'bimcloud', 'bimx', 'template', 'thaibim', 'eptar', 'rebar', 'เสริมเหล็ก', 'mep', 'lmt', 'codemeter', 'solo', 'studio', 'collaborate', 'max'],
        'gstarcad': ['cad', 'dwg', '2d', '3d', 'เขียนแบบ', 'ดราฟต์', 'autocad', 'gstar', 'gstaradc', 'gstarbim', 'cadprofi', 'mechanical', 'gnlm', 'network', 'perpetual', 'app.ai', 'appai', 'ซื้อขาด'],
        'bluebeam': ['bluebeam', 'revu', 'ถอดแบบ', 'takeoff', 'markup', 'มาร์กอัป', 'ตรวจแบบ pdf', 'วัดพื้นที่', 'boq', 'bbid', 'basics', 'core', 'complete'],
        'solibri': ['solibri', 'ตรวจแบบ', 'clash', 'ชนกัน', 'ตรวจโมเดล', 'model checker', 'ruleset', 'bcf', 'qa', 'audit', 'superrun', 'office', 'starter', 'essential', 'advanced'],
        'prota': ['prota', 'protastructure', 'protadetails', 'protasteel', 'protabim', 'โครงสร้าง', 'คอนกรีต', 'คสล', 'เสา', 'คาน', 'ฐานราก', 'แผ่นดินไหว', 'seismic', 'วิศวกรรม', 'steel viewer', 'seminar'],
        'idea-statica': ['idea', 'statica', 'ideastatica', 'จุดต่อ', 'connection', 'รอยต่อ', 'โบลท์', 'bolt', 'เชื่อม', 'weld', 'cbfem', 'csfm', 'anchor', 'โครงสร้างเหล็ก', 'steel', 'concrete'],
        'primavera-p6': ['primavera', 'p6', 'oracle', 'วางแผน', 'แผนงาน', 'ตารางงาน', 'cpm', 'gantt', 'eppm', 'opc', 'schedule', 'บริหารโครงการ', 'edelivery', 'request install'],
        'render': ['render', 'เรนเดอร์', 'ภาพเสมือน', 'ทัศนียภาพ', 'twinmotion', 'd5', 'lumion', 'enscape', 'v-ray', 'vray', 'corona', 'datasmith', 'epicinstaller', 'vr', 'animation', 'แสงเงา'],
        'foxit-tools': ['foxit', 'pdf', 'แก้ไข pdf', 'แปลงไฟล์', 'esign', 'ลายเซ็น', 'ocr', 'รวมไฟล์', 'deactivate', '8baht', 'perpetual', 'subscription'],
        'site-around': ['site', 'sitearound', 'หน้างาน', 'คุมงาน', 'ไซต์งาน', 'defect', 'ตรวจรับงาน', 'daily report', 'qc', 'cm', 'fm', 'iot', 'คลาวด์ก่อสร้าง']
    };

    const INTENT_KEYWORDS = {
        install: ['ดาวน์โหลด', 'โหลด', 'ติดตั้ง', 'download', 'install', 'installer', 'ตัวติดตั้ง', 'setup', 'เวอร์ชัน', 'version', 'mac', 'macos', 'windows', 'win', 'linux', 'driver', 'plugin', 'add-on', 'addon', 'template', 'thaibim', 'eptar', 'cadprofi'],
        trial: ['ทดลองใช้', 'ทดลอง', 'trial', 'ฟรี', 'free', 'สมัคร', 'ลงทะเบียน', 'demo', 'evaluation'],
        docs: ['คู่มือ', 'วิธี', 'ขั้นตอน', 'สอน', 'manual', 'guide', 'tutorial', 'youtube', 'วิดีโอ', 'activate', 'deactivate', 'return', 'license', 'สเปค', 'spec', 'requirements', 'อบรม', 'training', 'hands-on', 'run as admin'],
        sales: ['ขาย', 'เอกสารขาย', 'เอกสารฝ่ายขาย', 'โบรชัวร์', 'brochure', 'สไลด์', 'presentation', 'deck', 'เทียบ', 'เปรียบเทียบ', 'compare', 'ราคา', 'pricing', 'แผน', 'แพ็กเกจ', 'datasheet', 'what\'s new', 'seminar', 'ผลงาน', 'gallery'],
        faq: ['คำถาม', 'ปัญหา', 'ทำไม', 'ยังไง', 'อย่างไร', 'ไหม', 'ได้ไหม', 'ต่างกัน', 'faq', 'คืออะไร', 'ย้ายเครื่อง', 'รองรับ']
    };

    const TAB_META = {
        install: { label: 'ดาวน์โหลด', color: '#2563eb', bg: 'rgba(37,99,235,0.1)' },
        trial: { label: 'ทดลองใช้', color: '#0d9488', bg: 'rgba(13,148,136,0.1)' },
        docs: { label: 'คู่มือ', color: '#7c3aed', bg: 'rgba(124,58,237,0.1)' },
        sales: { label: 'เอกสารฝ่ายขาย', color: '#d97706', bg: 'rgba(217,119,6,0.12)' },
        faq: { label: 'คำถามที่พบบ่อย', color: '#4f46e5', bg: 'rgba(79,70,229,0.1)' }
    };

    let searchIndex = [];
    let activeFilterTab = 'all';
    let lastQuery = '';
    let lastResults = [];
    let showAllResults = false;
    let isCallingApi = false;

    function esc(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function escAttr(s) {
        return String(s || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
    }

    function fixHomeImgPath(src) {
        if (!src) return '';
        if (src.startsWith('data:') || src.startsWith('http')) return src;
        return src.replace(/^\.\.\//, '');
    }

    function loadAdminOverrides() {
        try {
            const raw = localStorage.getItem(ADMIN_OV_KEY);
            if (raw) return JSON.parse(raw);
        } catch (e) {}
        return window.CI3D_ADMIN_OVERRIDES || null;
    }

    function buildSearchIndex() {
        searchIndex = [];
        const catalog = (window.CI3D_LIVE_CATALOG && window.CI3D_LIVE_CATALOG.products) || {};
        const overrides = loadAdminOverrides();

        Object.keys(catalog).forEach(slug => {
            const prod = catalog[slug];
            const ov = overrides && overrides.products && overrides.products[slug] && overrides.products[slug].th;
            const prodLogo = fixHomeImgPath(prod.homeLogo || prod.logo || '');
            const prodPage = prod.pageUrl || ('products/' + slug + '.html');
            const syns = (SYNONYMS[slug] || []).join(' ');

            ['install', 'trial', 'docs', 'sales'].forEach(tabKey => {
                const groups = (ov && ov[tabKey] && Array.isArray(ov[tabKey].groups))
                    ? ov[tabKey].groups
                    : ((prod.th && prod.th[tabKey] && prod.th[tabKey].groups) || []);

                groups.forEach(g => {
                    const gTitle = g.title || g.tabLabel || '';
                    (g.items || []).forEach(item => {
                        const hasSubs = Array.isArray(item.subItems) && item.subItems.length > 0;
                        if (hasSubs) {
                            item.subItems.forEach(sub => {
                                searchIndex.push({
                                    type: tabKey,
                                    slug,
                                    productName: prod.name,
                                    productLogo: prodLogo,
                                    pageUrl: prodPage,
                                    groupTitle: gTitle,
                                    parentTitle: item.title,
                                    title: sub.title,
                                    desc: sub.sub || item.desc || '',
                                    url: sub.url,
                                    btnLabel: sub.btnLabel || 'ดาวน์โหลด',
                                    url2: sub.url2 || '',
                                    btnLabel2: sub.btnLabel2 || '',
                                    img: fixHomeImgPath(item.img || prodLogo),
                                    logoType: item.logoType || '',
                                    searchBlob: `${prod.name} ${slug} ${syns} ${gTitle} ${item.title} ${item.desc || ''} ${sub.title} ${sub.sub || ''} ${sub.btnLabel || ''} ${sub.btnLabel2 || ''}`.toLowerCase()
                                });
                            });
                            (item.subResources || []).forEach(sr => {
                                searchIndex.push({
                                    type: 'docs',
                                    slug,
                                    productName: prod.name,
                                    productLogo: prodLogo,
                                    pageUrl: prodPage,
                                    groupTitle: item.subResourcesTitle || gTitle,
                                    parentTitle: item.title,
                                    title: sr.title,
                                    desc: sr.sub || '',
                                    url: sr.url,
                                    btnLabel: sr.btnLabel || 'เปิดเอกสาร',
                                    url2: sr.url2 || '',
                                    btnLabel2: sr.btnLabel2 || '',
                                    img: '',
                                    logoType: sr.url && sr.url.includes('youtube') ? 'video' : 'pdf',
                                    searchBlob: `${prod.name} ${slug} ${syns} ${item.title} ${sr.title} ${sr.sub || ''} คู่มือ เอกสาร`.toLowerCase()
                                });
                            });
                        } else {
                            searchIndex.push({
                                type: tabKey,
                                slug,
                                productName: prod.name,
                                productLogo: prodLogo,
                                pageUrl: prodPage,
                                groupTitle: gTitle,
                                parentTitle: '',
                                title: item.title,
                                desc: item.desc || '',
                                url: item.url,
                                btnLabel: item.btnLabel || (tabKey === 'install' ? 'ดาวน์โหลด' : 'เปิดลิงก์'),
                                url2: item.url2 || '',
                                btnLabel2: item.btnLabel2 || '',
                                img: fixHomeImgPath(item.img || ''),
                                logoType: item.logoType || '',
                                searchBlob: `${prod.name} ${slug} ${syns} ${gTitle} ${item.title} ${item.desc || ''} ${item.btnLabel || ''} ${item.btnLabel2 || ''}`.toLowerCase()
                            });
                        }
                    });
                });
            });

            // Index FAQs
            const rawFaq = prod.th && prod.th.faq;
            const faqs = (ov && Array.isArray(ov.faq))
                ? ov.faq
                : (Array.isArray(rawFaq) ? rawFaq : ((rawFaq && rawFaq.items) || []));
            faqs.forEach(f => {
                searchIndex.push({
                    type: 'faq',
                    slug,
                    productName: prod.name,
                    productLogo: prodLogo,
                    pageUrl: prodPage,
                    groupTitle: 'คำถามที่พบบ่อย',
                    title: f.q,
                    desc: f.a,
                    url: prodPage,
                    btnLabel: 'ไปหน้าสินค้า',
                    img: '',
                    logoType: 'faq',
                    searchBlob: `${prod.name} ${slug} ${syns} faq คำถาม ${f.q} ${f.a}`.toLowerCase()
                });
            });
        });
    }

    function tokenize(q) {
        const clean = q.toLowerCase().replace(/[?؟!,()\/\[\]"'`]+/g, ' ').trim();
        const rawTokens = clean.split(/\s+/).filter(Boolean);
        // Also extract meaningful Thai/EN phrases inside continuous Thai queries
        const extras = [];
        Object.keys(SYNONYMS).forEach(slug => {
            if (clean.includes(slug)) extras.push(slug);
            SYNONYMS[slug].forEach(kw => {
                if (kw.length >= 2 && clean.includes(kw)) extras.push(kw);
            });
        });
        Object.keys(INTENT_KEYWORDS).forEach(intent => {
            INTENT_KEYWORDS[intent].forEach(kw => {
                if (kw.length >= 2 && clean.includes(kw)) extras.push(kw);
            });
        });
        return Array.from(new Set([...rawTokens, ...extras]));
    }

    function detectIntents(q) {
        const lower = q.toLowerCase();
        const hits = [];
        Object.keys(INTENT_KEYWORDS).forEach(intent => {
            if (INTENT_KEYWORDS[intent].some(kw => lower.includes(kw))) {
                hits.push(intent);
            }
        });
        return hits;
    }

    function detectTargetProducts(q) {
        const lower = q.toLowerCase();
        const prods = [];
        const nameChecks = {
            'archicad': ['archicad', 'อาร์คิแคด', 'thaibim', 'eptar', 'bimcloud', 'bimx', 'graphisoft'],
            'gstarcad': ['gstarcad', 'gstar', 'cadprofi', 'gstaradc', 'gstarbim', 'gnlm', 'autocad'],
            'bluebeam': ['bluebeam', 'revu', 'bbid'],
            'solibri': ['solibri', 'โซลิบริ', 'ruleset'],
            'prota': ['prota', 'protastructure', 'protasteel', 'protadetails', 'protabim'],
            'idea-statica': ['idea', 'statica', 'cbfem', 'csfm'],
            'primavera-p6': ['primavera', 'p6', 'oracle', 'edelivery'],
            'render': ['render', 'twinmotion', 'd5', 'lumion', 'enscape', 'v-ray', 'vray', 'corona', 'datasmith'],
            'foxit-tools': ['foxit', '8baht'],
            'site-around': ['sitearound', 'site around', 'site-around']
        };
        Object.keys(nameChecks).forEach(slug => {
            if (nameChecks[slug].some(k => lower.includes(k))) prods.push(slug);
        });
        return prods;
    }

    function runSemanticSearch(query) {
        if (!searchIndex.length) buildSearchIndex();
        const q = query.trim().toLowerCase();
        if (!q) return [];

        const tokens = tokenize(q);
        const intents = detectIntents(q);
        const explicitProds = detectTargetProducts(q);

        const scored = [];
        searchIndex.forEach(entry => {
            let score = 0;
            const titleL = entry.title.toLowerCase();
            const descL = entry.desc.toLowerCase();
            const prodL = entry.productName.toLowerCase();

            // Exact phrase boost
            if (titleL.includes(q)) score += 60;
            else if (descL.includes(q)) score += 30;
            else if (entry.searchBlob.includes(q)) score += 16;

            // Token matches
            let matchedTokens = 0;
            tokens.forEach(tok => {
                if (tok.length < 2) return;
                let hit = false;
                if (titleL.includes(tok)) { score += 18; hit = true; }
                else if (prodL.includes(tok) || entry.slug.includes(tok)) { score += 14; hit = true; }
                else if (descL.includes(tok)) { score += 10; hit = true; }
                else if (entry.searchBlob.includes(tok)) { score += 6; hit = true; }
                if (hit) matchedTokens++;
            });

            if (score <= 0) return;

            // Multi-token completeness boost
            if (tokens.length > 1 && matchedTokens >= 2) {
                score += matchedTokens * 8;
            }

            // Explicit product filter boost
            if (explicitProds.length > 0) {
                if (explicitProds.includes(entry.slug)) score += 28;
                else score -= 18;
            }

            // Intent alignment boost
            if (intents.length > 0) {
                if (intents.includes(entry.type)) score += 20;
            }

            if (score >= 12) {
                scored.push({ entry, score });
            }
        });

        scored.sort((a, b) => b.score - a.score);
        // Deduplicate by title+url
        const seen = new Set();
        const dedup = [];
        scored.forEach(s => {
            const key = `${s.entry.slug}|${s.entry.type}|${s.entry.title}|${s.entry.url}`;
            if (!seen.has(key)) {
                seen.add(key);
                dedup.push(s);
            }
        });
        return dedup;
    }

    function renderMiniLogo(entry) {
        if (entry.img) {
            return `<div class="ai-res-logo"><img src="${esc(entry.img)}" alt="${esc(entry.productName)}"></div>`;
        }
        const svg = LOGO_SVGS[entry.logoType] || LOGO_SVGS.web;
        return `<div class="ai-res-logo" aria-hidden="true">${svg}</div>`;
    }

    function buildLocalSummaryHtml(query, results) {
        if (!results.length) {
            return `ยังไม่พบรายการที่ตรงกับ <strong>"${esc(query)}"</strong> ในคลังข้อมูล CI-3D ค่ะ แนะนำลองพิมพ์คำสั้นลง เช่น ชื่อซอฟต์แวร์ หรือกดปุ่ม <strong>ถามต่อใน APP.AI ↗</strong> เพื่อค้นหาคำตอบเชิงลึกได้เลยค่ะ`;
        }
        const counts = { install: 0, trial: 0, docs: 0, sales: 0, faq: 0 };
        const prodSet = new Set();
        results.forEach(r => {
            counts[r.entry.type] = (counts[r.entry.type] || 0) + 1;
            prodSet.add(r.entry.productName);
        });
        const topProds = Array.from(prodSet).slice(0, 3).join(', ');
        const parts = [];
        if (counts.install) parts.push(`ดาวน์โหลด ${counts.install}`);
        if (counts.sales) parts.push(`เอกสารฝ่ายขาย ${counts.sales}`);
        if (counts.docs) parts.push(`คู่มือ ${counts.docs}`);
        if (counts.trial) parts.push(`ทดลองใช้ ${counts.trial}`);
        if (counts.faq) parts.push(`คำถามที่พบบ่อย ${counts.faq}`);

        const topFaq = results.find(r => r.entry.type === 'faq');
        let snippet = '';
        if (topFaq && (detectIntents(query).includes('faq') || results[0].entry.type === 'faq')) {
            const shortAns = topFaq.entry.desc.length > 180 ? topFaq.entry.desc.slice(0, 180) + '...' : topFaq.entry.desc;
            snippet = `<div class="ai-faq-highlight"><strong>สรุปคำตอบ (${esc(topFaq.entry.productName)}):</strong> ${esc(shortAns)}</div>`;
        }

        return `พบข้อมูลที่เกี่ยวข้องกับ <strong>"${esc(query)}"</strong> ทั้งหมด <strong>${results.length} รายการ</strong> ใน <strong>${esc(topProds)}</strong> (${parts.join(' · ')}) สามารถกดเปิดลิงก์หรือคัดลอกส่งลูกค้าได้ทันทีค่ะ${snippet}`;
    }

    function getAdminPublishedBuddyUrl() {
        try {
            const ov = loadAdminOverrides();
            const u = ov && ov.appAiConfig && ov.appAiConfig.buddyUrl;
            if (u && /^https?:\/\//i.test(String(u).trim())) return String(u).trim();
        } catch (e) {}
        return window.CI3D_BUDDY_CONNECT_URL || DEFAULT_APPAI_URL;
    }

    function getApiConfig() {
        const pubUrl = getAdminPublishedBuddyUrl();
        try {
            const raw = localStorage.getItem(API_CFG_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                const merged = Object.assign({ provider: 'none', endpoint: '', apiKey: '', model: '', buddyUrl: pubUrl }, parsed);
                if (!merged.buddyUrl || merged.buddyUrl === DEFAULT_APPAI_URL) merged.buddyUrl = pubUrl;
                return merged;
            }
        } catch (e) {}
        return { provider: 'none', endpoint: '', apiKey: '', model: '', buddyUrl: pubUrl };
    }

    function getBuddyConnectUrl() {
        const cfg = getApiConfig();
        const u = (cfg.buddyUrl || '').trim();
        return /^https?:\/\//i.test(u) ? u : DEFAULT_APPAI_URL;
    }

    function saveApiConfig(cfg) {
        try {
            localStorage.setItem(API_CFG_KEY, JSON.stringify(cfg));
        } catch (e) {}
    }

    function isLiveApiConfigured() {
        const c = getApiConfig();
        return c && c.provider !== 'none' && Boolean((c.apiKey || '').trim());
    }

    async function askLiveAiApi(query, results) {
        const cfg = getApiConfig();
        if (!isLiveApiConfigured()) return;
        const summaryEl = document.getElementById('appAiSummaryText');
        if (!summaryEl) return;

        isCallingApi = true;
        summaryEl.innerHTML = `<span class="ai-thinking"><span class="ai-dot-pulse"></span>APP.AI กำลังวิเคราะห์ข้อมูลจากคลัง CI-3D Tools...</span>`;

        const contextLines = results.slice(0, 8).map((r, i) => {
            const e = r.entry;
            return `${i + 1}. [${e.productName} | ${TAB_META[e.type].label}] ${e.title} : ${e.desc} (${e.url})`;
        }).join('\n');

        const systemPrompt = 'คุณคือผู้ช่วย APP.AI ของทีม CI-3D Support (บมจ. แอพพลิแคด) ตอบคำถามเป็นภาษาไทยที่สุภาพ (ใช้ ค่ะ) สั้นกระชับ ตรงประเด็น 2-4 บรรทัด โดยอ้างอิงจากข้อมูลคลัง CI-3D Tools ที่แนบมาเป็นหลัก ห้ามแต่งลิงก์ขึ้นเอง';
        const userPrompt = `คำถาม: ${query}\n\nข้อมูลที่ค้นพบในระบบ CI-3D Tools:\n${contextLines || '(ไม่พบรายการตรงตัวในฐานข้อมูล)'}`;

        try {
            let replyText = '';
            if (cfg.provider === 'gemini') {
                const model = (cfg.model || 'gemini-2.5-flash').trim();
                const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey.trim())}`;
                const resp = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ role: 'user', parts: [{ text: systemPrompt + '\n\n' + userPrompt }] }],
                        generationConfig: { temperature: 0.3, maxOutputTokens: 350 }
                    })
                });
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const data = await resp.json();
                replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            } else {
                const endpoint = (cfg.endpoint || 'https://api.openai.com/v1/chat/completions').trim();
                const model = (cfg.model || 'gpt-4o-mini').trim();
                const resp = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + cfg.apiKey.trim()
                    },
                    body: JSON.stringify({
                        model,
                        temperature: 0.3,
                        max_tokens: 350,
                        messages: [
                            { role: 'system', content: systemPrompt },
                            { role: 'user', content: userPrompt }
                        ]
                    })
                });
                if (!resp.ok) throw new Error('HTTP ' + resp.status);
                const data = await resp.json();
                replyText = data?.choices?.[0]?.message?.content || '';
            }

            if (replyText.trim()) {
                summaryEl.innerHTML = `<div class="ai-live-badge">ตอบโดย Live AI API</div>` + esc(replyText.trim()).replace(/\n/g, '<br>');
            } else {
                summaryEl.innerHTML = buildLocalSummaryHtml(query, results);
            }
        } catch (err) {
            summaryEl.innerHTML = buildLocalSummaryHtml(query, results) +
                `<div class="ai-api-warn">ไม่สามารถเชื่อมต่อ Live API ได้ (${esc(err.message)}) จึงแสดงผลจาก APP.AI Smart Index แทนค่ะ</div>`;
        } finally {
            isCallingApi = false;
        }
    }

    function renderPanel(query, results, triggerLiveApi) {
        const panel = document.getElementById('appAiPanel');
        if (!panel) return;

        if (!query.trim()) {
            panel.style.display = 'none';
            return;
        }

        panel.style.display = 'block';
        const counts = { all: results.length, install: 0, sales: 0, docs: 0, trial: 0, faq: 0 };
        results.forEach(r => { counts[r.entry.type] = (counts[r.entry.type] || 0) + 1; });

        if (activeFilterTab !== 'all' && !counts[activeFilterTab]) {
            activeFilterTab = 'all';
        }

        const filtered = activeFilterTab === 'all'
            ? results
            : results.filter(r => r.entry.type === activeFilterTab);

        const limit = showAllResults ? 30 : 6;
        const visible = filtered.slice(0, limit);

        const filterDefs = [
            { id: 'all', label: 'ทั้งหมด' },
            { id: 'install', label: 'ดาวน์โหลด' },
            { id: 'sales', label: 'เอกสารขาย' },
            { id: 'docs', label: 'คู่มือ' },
            { id: 'trial', label: 'ทดลองใช้' },
            { id: 'faq', label: 'FAQ' }
        ].filter(f => f.id === 'all' || counts[f.id] > 0);

        const modeLabel = isLiveApiConfigured() ? 'APP.AI Live API' : 'APP.AI Smart Search';

        const cardsHtml = visible.length ? visible.map(({ entry }) => {
            const meta = TAB_META[entry.type] || TAB_META.docs;
            if (entry.type === 'faq') {
                const copyAnswer = `${entry.title}\n${entry.desc}`;
                return `
                    <div class="ai-res-card ai-res-faq">
                        <div class="ai-res-head">
                            ${renderMiniLogo(entry)}
                            <div class="ai-res-meta">
                                <div class="ai-res-badges">
                                    <span class="ai-prod-tag">${esc(entry.productName)}</span>
                                    <span class="ai-cat-tag" style="color:${meta.color};background:${meta.bg};">${esc(meta.label)}</span>
                                </div>
                                <h4>${esc(entry.title)}</h4>
                            </div>
                        </div>
                        <p class="ai-faq-ans">${esc(entry.desc)}</p>
                        <div class="ai-res-actions">
                            <a href="${esc(entry.pageUrl)}" class="ai-act-link">เปิดหน้า ${esc(entry.productName)}</a>
                            <button type="button" class="ai-act-copy" onclick="window.appAiCopy(event, '${escAttr(copyAnswer)}', 'คัดลอกคำตอบแล้ว')">คัดลอกคำตอบ</button>
                        </div>
                    </div>
                `;
            }

            const copyPayload = entry.url2
                ? `${entry.title}\n${entry.btnLabel2} : ${entry.url2}\n${entry.btnLabel} : ${entry.url}`
                : entry.url;
            const btn2Html = entry.url2
                ? `<a href="${esc(entry.url2)}" target="_blank" rel="noopener" class="ai-act-link primary">${esc(entry.btnLabel2)}</a>`
                : '';

            return `
                <div class="ai-res-card">
                    <div class="ai-res-head">
                        ${renderMiniLogo(entry)}
                        <div class="ai-res-meta">
                            <div class="ai-res-badges">
                                <span class="ai-prod-tag">${esc(entry.productName)}</span>
                                <span class="ai-cat-tag" style="color:${meta.color};background:${meta.bg};">${esc(meta.label)}</span>
                            </div>
                            <h4>${esc(entry.title)}</h4>
                            ${entry.desc ? `<p>${esc(entry.desc)}</p>` : ''}
                        </div>
                    </div>
                    <div class="ai-res-actions">
                        <a href="${esc(entry.url)}" target="_blank" rel="noopener" class="ai-act-link ${!entry.url2 ? 'primary' : ''}">${esc(entry.btnLabel)}</a>
                        ${btn2Html}
                        <button type="button" class="ai-act-copy" onclick="window.appAiCopy(event, '${escAttr(copyPayload)}', 'คัดลอกลิงก์แล้ว')">คัดลอกลิงก์</button>
                    </div>
                </div>
            `;
        }).join('') : '';

        const moreBtnHtml = filtered.length > limit
            ? `<div class="ai-more-wrap"><button type="button" class="ai-more-btn" onclick="window.appAiShowAll()">ดูผลลัพธ์ทั้งหมด (${filtered.length} รายการ)</button></div>`
            : '';

        panel.innerHTML = `
            <div class="ai-panel-top">
                <div class="ai-panel-brand">
                    <span class="ai-spark-badge" aria-hidden="true">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>
                    </span>
                    <span class="ai-panel-title">APP.AI ผู้ช่วยค้นหาข้อมูล</span>
                    <span class="ai-mode-pill">${esc(modeLabel)}</span>
                </div>
                <div class="ai-panel-top-right">
                    <button type="button" class="ai-top-btn" onclick="window.openAppAiPortal(true)">ถามต่อใน APP.AI ↗</button>
                    <button type="button" class="ai-top-icon-btn" onclick="window.closeAppAiPanel()" title="ปิดผลลัพธ์">&times;</button>
                </div>
            </div>
            <div class="ai-summary-box" id="appAiSummaryText">${buildLocalSummaryHtml(query, results)}</div>
            ${filterDefs.length > 1 ? `
                <div class="ai-filter-row">
                    ${filterDefs.map(f => `
                        <button type="button" class="ai-filter-chip ${activeFilterTab === f.id ? 'active' : ''}" onclick="window.setAppAiFilter('${f.id}')">
                            <span>${esc(f.label)}</span>
                            <span class="ai-chip-cnt">${counts[f.id]}</span>
                        </button>
                    `).join('')}
                </div>
            ` : ''}
            ${cardsHtml ? `<div class="ai-res-grid">${cardsHtml}</div>` : ''}
            ${moreBtnHtml}
        `;

        if (triggerLiveApi && isLiveApiConfigured() && !isCallingApi) {
            askLiveAiApi(query, results);
        }
    }

    function showToast(msg) {
        let t = document.getElementById('appAiToast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'appAiToast';
            t.className = 'ai-toast';
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(t._timer);
        t._timer = setTimeout(() => t.classList.remove('show'), 2200);
    }

    window.appAiCopy = function (e, text, label) {
        if (e) e.stopPropagation();
        const done = () => showToast(label || 'คัดลอกลิงก์แล้ว');
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        } else {
            fallbackCopy(text, done);
        }
    };

    function fallbackCopy(text, cb) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        if (cb) cb();
    }

    window.setAppAiFilter = function (tabId) {
        activeFilterTab = tabId || 'all';
        showAllResults = false;
        renderPanel(lastQuery, lastResults, false);
    };

    window.appAiShowAll = function () {
        showAllResults = true;
        renderPanel(lastQuery, lastResults, false);
    };

    window.closeAppAiPanel = function () {
        const panel = document.getElementById('appAiPanel');
        if (panel) panel.style.display = 'none';
    };

    window.openAppAiPortal = function (copyQuery) {
        const input = document.getElementById('aiSearchInput');
        const q = (input ? input.value : lastQuery).trim();
        if (copyQuery && q) {
            const topRefs = lastResults.slice(0, 3).map(r => `- ${r.entry.productName}: ${r.entry.title} (${r.entry.url})`).join('\n');
            const payload = topRefs
                ? `${q}\n\nข้อมูลอ้างอิงจาก CI-3D Tools:\n${topRefs}`
                : q;
            window.appAiCopy(null, payload, 'คัดลอกคำถามแล้ว วางถามต่อใน Buddy Connect ได้เลยค่ะ');
        }
        window.open(getBuddyConnectUrl(), '_blank', 'noopener');
    };

    window.testKnowledgeApi = async function () {
        const st = document.getElementById('aiApiStatusMsg');
        if (st) st.textContent = 'กำลังตรวจสอบ...';
        try {
            const r = await fetch(LIVE_KNOWLEDGE_API + '?t=' + Date.now(), { cache: 'no-store' });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            const j = await r.json();
            const pCnt = (j.products || []).length;
            const lCnt = (j.totals && j.totals.linksAndResources) || 0;
            const fCnt = (j.totals && j.totals.faqs) || 0;
            if (st) st.innerHTML = `<span style="color:#059669;font-weight:600;">✓ ออนไลน์ปกติ (200 OK) · ${pCnt} สินค้า · ${lCnt} ลิงก์ · ${fCnt} FAQ</span>`;
        } catch (e) {
            if (st) st.innerHTML = `<span style="color:#dc2626;font-weight:600;">✗ เชื่อมต่อไม่ได้ (${esc(e.message)})</span>`;
        }
    };

    window.openAppAiSettings = function () {
        let modal = document.getElementById('appAiSettingsModal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'appAiSettingsModal';
            modal.className = 'ai-modal-backdrop';
            modal.innerHTML = `
                <div class="ai-modal-card" role="dialog" aria-modal="true" aria-label="ตั้งค่าเชื่อมต่อ APP.AI / Buddy Connect">
                    <div class="ai-modal-head">
                        <h3>ตั้งค่าเชื่อมต่อ APP.AI &amp; Buddy Connect</h3>
                        <button type="button" class="ai-top-icon-btn" onclick="window.closeAppAiSettings()">&times;</button>
                    </div>
                    <p class="ai-modal-desc">ผูกปุ่ม <strong>APP.AI ↗</strong> บนหน้าแรกเข้ากับห้องแชต <strong>Buddy Connect (CI-3D Software Tools)</strong> ของคุณโดยตรง พร้อมคัดลอก URL API ให้ Buddy Connect อ่านข้อมูลจากเว็บนี้แบบเรียลไทม์ค่ะ</p>

                    <div class="ai-field">
                        <label>ลิงก์ห้องแชต Buddy Connect ของฉัน (URL ปุ่ม APP.AI ↗)</label>
                        <input type="url" id="aiCfgBuddyUrl" placeholder="https://ai.applicad.app/... (วางลิงก์ห้องแชต CI-3D Software Tools)">
                    </div>

                    <div class="ai-field" style="background:var(--search-bg);border:1px solid var(--border-color);border-radius:10px;padding:10px 12px;">
                        <label style="margin-bottom:6px;">Knowledge API Endpoint (สำหรับใส่ใน Buddy Connect)</label>
                        <div style="display:flex;gap:6px;align-items:center;">
                            <input type="text" readonly value="${LIVE_KNOWLEDGE_API}" style="font-size:11.5px;background:var(--card-bg);padding:6px 9px;">
                            <button type="button" class="ai-act-copy" onclick="window.appAiCopy(event, '${LIVE_KNOWLEDGE_API}', 'คัดลอก URL API แล้ว')">คัดลอก</button>
                            <button type="button" class="ai-act-copy" onclick="window.testKnowledgeApi()">ทดสอบ</button>
                        </div>
                        <div id="aiApiStatusMsg" style="font-size:11.5px;color:var(--text-muted);margin-top:5px;">กด "ทดสอบ" เพื่อเช็กสถานะ 200 OK ของ API ออนไลน์</div>
                    </div>

                    <div class="ai-field">
                        <label>โหมดสรุปคำตอบอัตโนมัติบนหน้าแรก</label>
                        <select id="aiCfgProvider" onchange="window.toggleAiCfgFields()">
                            <option value="none">APP.AI Smart Search (ค้นลึก 354 รายการ — ไม่ต้องใช้ Key)</option>
                            <option value="openai">APP.AI / OpenAI-Compatible API</option>
                            <option value="gemini">Google Gemini API</option>
                        </select>
                    </div>
                    <div id="aiCfgEndpointWrap" class="ai-field" style="display:none;">
                        <label>API Endpoint URL</label>
                        <input type="url" id="aiCfgEndpoint" placeholder="https://api.openai.com/v1/chat/completions">
                    </div>
                    <div id="aiCfgKeyWrap" class="ai-field" style="display:none;">
                        <label>API Key (เก็บเฉพาะในเครื่องนี้ผ่าน LocalStorage)</label>
                        <input type="password" id="aiCfgKey" placeholder="วาง API Key...">
                    </div>
                    <div id="aiCfgModelWrap" class="ai-field" style="display:none;">
                        <label>ชื่อโมเดล (Model)</label>
                        <input type="text" id="aiCfgModel" placeholder="gemini-2.5-flash หรือ gpt-4o-mini">
                    </div>
                    <div class="ai-modal-foot">
                        <button type="button" class="ai-act-link" style="cursor:pointer;" onclick="window.openAppAiPortal(false)">เปิด Buddy Connect ↗</button>
                        <div style="display:flex;gap:8px;">
                            <button type="button" class="ai-act-copy" onclick="window.closeAppAiSettings()">ยกเลิก</button>
                            <button type="button" class="ai-act-link primary" style="cursor:pointer;" onclick="window.saveAppAiSettings()">บันทึกการตั้งค่า</button>
                        </div>
                    </div>
                </div>
            `;
            modal.addEventListener('click', function (e) {
                if (e.target === modal) window.closeAppAiSettings();
            });
            document.body.appendChild(modal);
        }

        const cfg = getApiConfig();
        document.getElementById('aiCfgBuddyUrl').value = cfg.buddyUrl || DEFAULT_APPAI_URL;
        document.getElementById('aiCfgProvider').value = cfg.provider || 'none';
        document.getElementById('aiCfgEndpoint').value = cfg.endpoint || '';
        document.getElementById('aiCfgKey').value = cfg.apiKey || '';
        document.getElementById('aiCfgModel').value = cfg.model || '';
        window.toggleAiCfgFields();
        modal.classList.add('open');
    };

    window.toggleAiCfgFields = function () {
        const p = document.getElementById('aiCfgProvider').value;
        document.getElementById('aiCfgEndpointWrap').style.display = (p === 'openai') ? 'block' : 'none';
        document.getElementById('aiCfgKeyWrap').style.display = (p !== 'none') ? 'block' : 'none';
        document.getElementById('aiCfgModelWrap').style.display = (p !== 'none') ? 'block' : 'none';
        const mInput = document.getElementById('aiCfgModel');
        if (p === 'gemini' && !mInput.value) mInput.placeholder = 'gemini-2.5-flash';
        if (p === 'openai' && !mInput.value) mInput.placeholder = 'gpt-4o-mini';
    };

    window.closeAppAiSettings = function () {
        const modal = document.getElementById('appAiSettingsModal');
        if (modal) modal.classList.remove('open');
    };

    window.saveAppAiSettings = function () {
        const buddyUrl = (document.getElementById('aiCfgBuddyUrl').value || '').trim() || DEFAULT_APPAI_URL;
        const provider = document.getElementById('aiCfgProvider').value;
        const endpoint = document.getElementById('aiCfgEndpoint').value.trim();
        const apiKey = document.getElementById('aiCfgKey').value.trim();
        const model = document.getElementById('aiCfgModel').value.trim();
        saveApiConfig({ buddyUrl, provider, endpoint, apiKey, model });
        window.closeAppAiSettings();
        showToast('บันทึกการตั้งค่า APP.AI / Buddy Connect แล้วค่ะ');
        if (lastQuery) {
            renderPanel(lastQuery, lastResults, true);
        }
    };

    // Public entry point called from index.html
    window.runAppAiSearch = function (query, triggerLiveApi) {
        lastQuery = String(query || '').trim();
        showAllResults = false;
        if (!lastQuery) {
            lastResults = [];
            activeFilterTab = 'all';
            renderPanel('', [], false);
            return [];
        }
        lastResults = runSemanticSearch(lastQuery);
        renderPanel(lastQuery, lastResults, Boolean(triggerLiveApi));
        return lastResults;
    };

    window.getAppAiStats = function () {
        if (!searchIndex.length) buildSearchIndex();
        return { totalIndexed: searchIndex.length };
    };

    document.addEventListener('DOMContentLoaded', buildSearchIndex);
})();
