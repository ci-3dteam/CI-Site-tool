/* =====================================================================
   CI-3D TOOLS — Floating App AI Glass Block Chat Drawer
   Embeds AppliCAD App AI Buddy (https://ai.applicad.app/chat/agent/229)
   with Liquid Glass block styling, App AI logo, and compact mobile bar.
   ===================================================================== */
(function () {
    'use strict';
    if (window.__ci3dAiChatWidgetInit) return;
    window.__ci3dAiChatWidgetInit = true;

    const DEFAULT_URL = 'https://ai.applicad.app/chat/agent/229';
    const LEGACY_URLS = [
        'https://ai.applicad.app/',
        'https://ai.applicad.app',
        'https://app-ai.applicadthai.com/',
        'https://app-ai.applicadthai.com'
    ];
    const API_CFG_KEY = 'ci3d_app_ai_config_v1';
    const ADMIN_OV_KEY = 'ci3d_admin_overrides_v3';

    function getChatUrl() {
        const normalize = (u) => {
            const s = String(u || '').trim();
            if (!s || !/^https?:\/\//i.test(s) || LEGACY_URLS.includes(s)) return null;
            return s;
        };
        try {
            const ovRaw = localStorage.getItem(ADMIN_OV_KEY);
            if (ovRaw) {
                const ov = JSON.parse(ovRaw);
                const u = normalize(ov && ov.appAiConfig && ov.appAiConfig.buddyUrl);
                if (u) return u;
            }
        } catch (e) {}
        try {
            const pub = window.CI3D_ADMIN_OVERRIDES && window.CI3D_ADMIN_OVERRIDES.appAiConfig && window.CI3D_ADMIN_OVERRIDES.appAiConfig.buddyUrl;
            const u = normalize(pub);
            if (u) return u;
        } catch (e) {}
        try {
            const cfgRaw = localStorage.getItem(API_CFG_KEY);
            if (cfgRaw) {
                const cfg = JSON.parse(cfgRaw);
                const u = normalize(cfg && cfg.buddyUrl);
                if (u) return u;
            }
        } catch (e) {}
        return DEFAULT_URL;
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

    function injectStyles() {
        if (document.getElementById('ci3d-ai-chat-widget-css')) return;
        const style = document.createElement('style');
        style.id = 'ci3d-ai-chat-widget-css';
        style.textContent = `
            .ci3d-ai-fab, .ci3d-ai-drawer, .ci3d-ai-drawer button, .ci3d-ai-drawer a {
                -webkit-tap-highlight-color: transparent;
                font-family: 'Prompt', -apple-system, BlinkMacSystemFont, sans-serif;
                box-sizing: border-box;
            }
            .ci3d-ai-fab, .ci3d-ai-drawer {
                --ci3d-ai-g1: #9333ea;
                --ci3d-ai-g2: #4f46e5;
                --ci3d-ai-g3: #1d149b;
            }
            [data-theme="dark"] .ci3d-ai-fab,
            body.dark-mode .ci3d-ai-fab,
            [data-theme="dark"] .ci3d-ai-drawer,
            body.dark-mode .ci3d-ai-drawer {
                --ci3d-ai-g1: #c084fc;
                --ci3d-ai-g2: #818cf8;
                --ci3d-ai-g3: #60a5fa;
            }

            /* --- FLOATING GLASS FAB --- */
            .ci3d-ai-fab {
                position: fixed;
                right: 22px;
                bottom: 22px;
                z-index: 9800;
                height: 46px;
                padding: 0 16px 0 12px;
                border-radius: 999px;
                border: 1.5px solid rgba(255, 255, 255, 0.9);
                background: linear-gradient(150deg, rgba(255, 255, 255, 0.86) 0%, rgba(241, 245, 249, 0.72) 100%);
                backdrop-filter: blur(24px) saturate(185%);
                -webkit-backdrop-filter: blur(24px) saturate(185%);
                color: #0f172a;
                display: inline-flex;
                align-items: center;
                gap: 8px;
                font-size: 13.5px;
                font-weight: 600;
                letter-spacing: 0.01em;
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
            .ci3d-ai-fab:hover {
                transform: translateY(-2px);
                box-shadow:
                    0 16px 36px -8px rgba(79, 70, 229, 0.36),
                    0 3px 10px rgba(15, 23, 42, 0.1),
                    inset 0 1.5px 1px rgba(255, 255, 255, 1);
            }
            .ci3d-ai-fab:hover::before {
                opacity: 0.8;
            }
            .ci3d-ai-fab.is-hidden {
                opacity: 0;
                pointer-events: none;
                transform: translateY(10px) scale(0.95);
            }
            [data-theme="dark"] .ci3d-ai-fab,
            body.dark-mode .ci3d-ai-fab {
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
            }

            /* --- LIQUID GLASS BACKDROP --- */
            .ci3d-ai-backdrop {
                position: fixed;
                inset: 0;
                z-index: 10990;
                background: radial-gradient(circle at 75% 45%, rgba(15, 23, 42, 0.14), rgba(15, 23, 42, 0.36));
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.22s ease;
            }
            [data-theme="dark"] .ci3d-ai-backdrop,
            body.dark-mode .ci3d-ai-backdrop {
                background: radial-gradient(circle at 75% 45%, rgba(2, 6, 23, 0.44), rgba(2, 6, 23, 0.7));
            }
            .ci3d-ai-backdrop.open {
                opacity: 1;
                pointer-events: auto;
            }

            /* --- LIQUID GLASS BLOCK POP-UP DRAWER --- */
            .ci3d-ai-drawer {
                position: fixed;
                top: 14px;
                right: 14px;
                bottom: 14px;
                width: 468px;
                max-width: calc(100vw - 28px);
                z-index: 11000;
                padding: 10px;
                gap: 8px;
                border-radius: 26px;
                background: linear-gradient(155deg, rgba(255, 255, 255, 0.80) 0%, rgba(255, 255, 255, 0.62) 58%, rgba(241, 245, 249, 0.70) 100%);
                backdrop-filter: blur(34px) saturate(190%);
                -webkit-backdrop-filter: blur(34px) saturate(190%);
                border: 1.5px solid rgba(255, 255, 255, 0.88);
                box-shadow:
                    0 32px 80px -20px rgba(15, 23, 42, 0.32),
                    0 2px 6px rgba(15, 23, 42, 0.08),
                    inset 0 1.5px 1px rgba(255, 255, 255, 0.96),
                    inset 0 -1px 2px rgba(15, 23, 42, 0.06);
                color: #0f172a;
                display: flex;
                flex-direction: column;
                overflow: hidden;
                transform: translateX(calc(100% + 28px));
                transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), width 0.22s ease;
            }
            .ci3d-ai-drawer::before {
                content: '';
                position: absolute;
                top: -42px;
                left: -30px;
                right: -30px;
                height: 150px;
                background: radial-gradient(circle at 22% 30%, rgba(56, 189, 248, 0.24), rgba(139, 92, 246, 0.18) 52%, rgba(251, 146, 60, 0.10) 84%, transparent);
                filter: blur(28px);
                pointer-events: none;
                z-index: 0;
            }
            .ci3d-ai-drawer > * {
                position: relative;
                z-index: 1;
            }
            .ci3d-ai-drawer.open {
                transform: translateX(0);
            }
            .ci3d-ai-drawer.is-wide {
                width: 680px;
            }
            [data-theme="dark"] .ci3d-ai-drawer,
            body.dark-mode .ci3d-ai-drawer {
                background: linear-gradient(155deg, rgba(30, 41, 59, 0.86) 0%, rgba(15, 23, 42, 0.80) 100%);
                border-color: rgba(255, 255, 255, 0.16);
                box-shadow:
                    0 34px 80px -18px rgba(0, 0, 0, 0.72),
                    inset 0 1px 0 rgba(255, 255, 255, 0.22);
                color: #f8fafc;
            }

            /* --- GLASS HEADER BLOCK --- */
            .ci3d-ai-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 10px 12px;
                border-radius: 17px;
                background: rgba(255, 255, 255, 0.64);
                border: 1px solid rgba(255, 255, 255, 0.88);
                box-shadow:
                    inset 0 1px 0 rgba(255, 255, 255, 0.96),
                    0 6px 16px -10px rgba(15, 23, 42, 0.14);
                color: #0f172a;
                flex-shrink: 0;
            }
            [data-theme="dark"] .ci3d-ai-head,
            body.dark-mode .ci3d-ai-head {
                background: rgba(15, 23, 42, 0.52);
                border-color: rgba(255, 255, 255, 0.13);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
                color: #f8fafc;
            }
            .ci3d-ai-brand {
                display: flex;
                align-items: center;
                gap: 9px;
                min-width: 0;
            }
            .ci3d-ai-avatar {
                width: 34px;
                height: 34px;
                border-radius: 11px;
                background: rgba(255, 255, 255, 0.86);
                border: 1px solid rgba(139, 92, 246, 0.22);
                box-shadow:
                    0 4px 12px -4px rgba(79, 70, 229, 0.2),
                    inset 0 1px 0 #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            [data-theme="dark"] .ci3d-ai-avatar,
            body.dark-mode .ci3d-ai-avatar {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(167, 139, 250, 0.3);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
            }
            .ci3d-ai-title-wrap {
                min-width: 0;
            }
            .ci3d-ai-title {
                font-size: 13.5px;
                font-weight: 600;
                line-height: 1.25;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .ci3d-ai-sub {
                font-size: 11px;
                color: #475569;
                line-height: 1.2;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            [data-theme="dark"] .ci3d-ai-sub,
            body.dark-mode .ci3d-ai-sub {
                color: #94a3b8;
            }
            .ci3d-ai-actions {
                display: flex;
                align-items: center;
                gap: 5px;
                flex-shrink: 0;
            }
            .ci3d-ai-icon-btn {
                height: 30px;
                min-width: 30px;
                padding: 0 8px;
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.9);
                background: rgba(255, 255, 255, 0.68);
                color: #334155;
                font-size: 12px;
                font-weight: 500;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 4px;
                cursor: pointer;
                text-decoration: none;
                box-shadow: 0 2px 6px rgba(15, 23, 42, 0.06);
                transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
                outline: none;
            }
            .ci3d-ai-icon-btn:hover {
                background: rgba(255, 255, 255, 0.96);
                color: #0f172a;
            }
            [data-theme="dark"] .ci3d-ai-icon-btn,
            body.dark-mode .ci3d-ai-icon-btn {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(255, 255, 255, 0.16);
                color: #cbd5e1;
                box-shadow: none;
            }
            [data-theme="dark"] .ci3d-ai-icon-btn:hover,
            body.dark-mode .ci3d-ai-icon-btn:hover {
                background: rgba(255, 255, 255, 0.18);
                color: #ffffff;
            }

            /* --- COMPACT 1-LINE GLASS TIP BAR --- */
            .ci3d-ai-tip {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 6px 11px;
                border-radius: 12px;
                background: rgba(255, 255, 255, 0.56);
                border: 1px solid rgba(255, 255, 255, 0.84);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
                color: #475569;
                font-size: 11.5px;
                line-height: 1.3;
                flex-shrink: 0;
            }
            [data-theme="dark"] .ci3d-ai-tip,
            body.dark-mode .ci3d-ai-tip {
                background: rgba(15, 23, 42, 0.46);
                border-color: rgba(255, 255, 255, 0.12);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
                color: #cbd5e1;
            }
            .ci3d-ai-tip-text {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                min-width: 0;
            }
            .ci3d-ai-tip a {
                color: #4f46e5;
                font-weight: 600;
                text-decoration: none;
                white-space: nowrap;
            }
            .ci3d-ai-tip a:hover {
                text-decoration: underline;
            }
            [data-theme="dark"] .ci3d-ai-tip a,
            body.dark-mode .ci3d-ai-tip a {
                color: #93c5fd;
            }
            .ci3d-ai-tip-close {
                background: none;
                border: none;
                color: inherit;
                opacity: 0.65;
                cursor: pointer;
                font-size: 14px;
                line-height: 1;
                padding: 1px 4px;
                flex-shrink: 0;
            }
            .ci3d-ai-tip-close:hover { opacity: 1; }

            /* --- INNER GLASS CHAT PANE --- */
            .ci3d-ai-body {
                position: relative;
                flex: 1;
                min-height: 0;
                border-radius: 17px;
                overflow: hidden;
                background: rgba(255, 255, 255, 0.88);
                border: 1px solid rgba(255, 255, 255, 0.86);
                box-shadow:
                    inset 0 1px 0 rgba(255, 255, 255, 0.94),
                    0 8px 20px -14px rgba(15, 23, 42, 0.14);
            }
            [data-theme="dark"] .ci3d-ai-body,
            body.dark-mode .ci3d-ai-body {
                background: rgba(15, 23, 42, 0.72);
                border-color: rgba(255, 255, 255, 0.12);
                box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
            }
            .ci3d-ai-loading {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 10px;
                color: #475569;
                font-size: 12.5px;
                background: rgba(248, 250, 252, 0.85);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                z-index: 2;
                transition: opacity 0.2s ease;
            }
            [data-theme="dark"] .ci3d-ai-loading,
            body.dark-mode .ci3d-ai-loading {
                color: #cbd5e1;
                background: rgba(15, 23, 42, 0.85);
            }
            .ci3d-ai-loading.hidden {
                opacity: 0;
                pointer-events: none;
            }
            .ci3d-ai-spinner {
                width: 24px;
                height: 24px;
                border-radius: 50%;
                border: 2.5px solid rgba(148, 163, 184, 0.35);
                border-top-color: #4f46e5;
                animation: ci3dAiSpin 0.75s linear infinite;
            }
            @keyframes ci3dAiSpin { to { transform: rotate(360deg); } }
            .ci3d-ai-iframe {
                width: 100%;
                height: 100%;
                border: 0;
                display: block;
                background: #ffffff;
            }

            /* --- MOBILE RESPONSIVE (GLASS BLOCK + SINGLE-LINE TIP) --- */
            @media (max-width: 640px) {
                .ci3d-ai-fab {
                    right: 14px;
                    bottom: 14px;
                    height: 42px;
                    padding: 0 13px 0 10px;
                    font-size: 12.5px;
                    gap: 6px;
                }
                .ci3d-ai-drawer,
                .ci3d-ai-drawer.is-wide {
                    top: 8px;
                    right: 8px;
                    bottom: 8px;
                    left: 8px;
                    width: auto;
                    max-width: none;
                    border-radius: 22px;
                    padding: 8px;
                    gap: 6px;
                }
                .ci3d-ai-head {
                    padding: 8px 10px;
                    border-radius: 15px;
                }
                .ci3d-ai-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 10px;
                }
                .ci3d-ai-title {
                    font-size: 13px;
                }
                .ci3d-ai-sub {
                    font-size: 10.5px;
                }
                .ci3d-ai-icon-btn {
                    height: 28px;
                    min-width: 28px;
                    padding: 0 6px;
                    border-radius: 9px;
                }
                .ci3d-ai-tip {
                    padding: 5px 10px;
                    font-size: 11px;
                    border-radius: 11px;
                    gap: 6px;
                }
                .ci3d-ai-body {
                    border-radius: 14px;
                }
                .ci3d-ai-expand-btn { display: none !important; }
                .ci3d-ai-ext-label { display: none; }
            }
        `;
        document.head.appendChild(style);
    }

    function buildWidget() {
        if (document.getElementById('ci3dAiFab')) return;
        injectStyles();

        const chatUrl = getChatUrl();
        const fabLogo = createAppAiLogoSvg('ci3dAppAiGradFab', 22);
        const headLogo = createAppAiLogoSvg('ci3dAppAiGradHead', 23);

        const fab = document.createElement('button');
        fab.id = 'ci3dAiFab';
        fab.type = 'button';
        fab.className = 'ci3d-ai-fab';
        fab.setAttribute('aria-label', 'เปิดแชต App AI (CI-3D Tools Helper)');
        fab.title = 'คุยกับ App AI (CI-3D Tools Helper)';
        fab.innerHTML = `<span class="ci3d-ai-fab-icon">${fabLogo}</span><span>App AI</span><span class="ci3d-ai-fab-dot" aria-hidden="true"></span>`;

        const backdrop = document.createElement('div');
        backdrop.id = 'ci3dAiBackdrop';
        backdrop.className = 'ci3d-ai-backdrop';

        const drawer = document.createElement('aside');
        drawer.id = 'ci3dAiDrawer';
        drawer.className = 'ci3d-ai-drawer';
        drawer.setAttribute('aria-label', 'CI-3D Tools Helper Chat');
        drawer.innerHTML = `
            <div class="ci3d-ai-head">
                <div class="ci3d-ai-brand">
                    <div class="ci3d-ai-avatar">${headLogo}</div>
                    <div class="ci3d-ai-title-wrap">
                        <div class="ci3d-ai-title">CI-3D Tools Helper</div>
                        <div class="ci3d-ai-sub">App AI · Buddy</div>
                    </div>
                </div>
                <div class="ci3d-ai-actions">
                    <button type="button" id="ci3dAiExpandBtn" class="ci3d-ai-icon-btn ci3d-ai-expand-btn" title="ขยาย/ย่อความกว้าง">↔</button>
                    <button type="button" id="ci3dAiReloadBtn" class="ci3d-ai-icon-btn" title="รีโหลดหน้าต่างแชต">↻</button>
                    <a id="ci3dAiExternalLink" class="ci3d-ai-icon-btn" href="${chatUrl}" target="_blank" rel="noopener" title="เปิดเต็มจอในแท็บใหม่"><span class="ci3d-ai-ext-label">เปิดเต็มจอ</span> ↗</a>
                    <button type="button" id="ci3dAiCloseBtn" class="ci3d-ai-icon-btn" title="ปิด (Esc)">✕</button>
                </div>
            </div>
            <div class="ci3d-ai-tip" id="ci3dAiTip">
                <span class="ci3d-ai-tip-text">ติดล็อกอิน ZOHO? กด <a href="${chatUrl}" target="_blank" rel="noopener">เปิดเต็มจอ ↗</a> แล้วกด ↻</span>
                <button type="button" class="ci3d-ai-tip-close" id="ci3dAiTipClose" aria-label="ซ่อนข้อความ">×</button>
            </div>
            <div class="ci3d-ai-body">
                <div class="ci3d-ai-loading" id="ci3dAiLoading">
                    <div class="ci3d-ai-spinner"></div>
                    <span>กำลังเชื่อมต่อ App AI...</span>
                </div>
                <iframe id="ci3dAiIframe" class="ci3d-ai-iframe" title="CI-3D Tools Helper" allow="clipboard-read; clipboard-write; microphone"></iframe>
            </div>
        `;

        document.body.appendChild(fab);
        document.body.appendChild(backdrop);
        document.body.appendChild(drawer);

        const iframe = document.getElementById('ci3dAiIframe');
        const loading = document.getElementById('ci3dAiLoading');
        const extLink = document.getElementById('ci3dAiExternalLink');
        let loaded = false;

        iframe.addEventListener('load', () => {
            if (loaded) loading.classList.add('hidden');
        });

        function openDrawer() {
            const url = getChatUrl();
            extLink.href = url;
            const tipLink = drawer.querySelector('.ci3d-ai-tip a');
            if (tipLink) tipLink.href = url;
            if (!loaded) {
                loaded = true;
                loading.classList.remove('hidden');
                iframe.src = url;
                setTimeout(() => loading.classList.add('hidden'), 6000);
            }
            drawer.classList.add('open');
            backdrop.classList.add('open');
            fab.classList.add('is-hidden');
        }

        function closeDrawer() {
            drawer.classList.remove('open');
            backdrop.classList.remove('open');
            fab.classList.remove('is-hidden');
        }

        fab.addEventListener('click', openDrawer);
        backdrop.addEventListener('click', closeDrawer);
        document.getElementById('ci3dAiCloseBtn').addEventListener('click', closeDrawer);
        document.getElementById('ci3dAiExpandBtn').addEventListener('click', () => {
            drawer.classList.toggle('is-wide');
        });
        document.getElementById('ci3dAiReloadBtn').addEventListener('click', () => {
            const url = getChatUrl();
            loaded = true;
            loading.classList.remove('hidden');
            iframe.src = url;
            setTimeout(() => loading.classList.add('hidden'), 6000);
        });
        document.getElementById('ci3dAiTipClose').addEventListener('click', () => {
            const tip = document.getElementById('ci3dAiTip');
            if (tip) tip.style.display = 'none';
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
        });

        window.openAppAiDrawer = openDrawer;
        window.closeAppAiDrawer = closeDrawer;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildWidget);
    } else {
        buildWidget();
    }
})();