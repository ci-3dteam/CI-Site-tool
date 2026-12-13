/* =====================================================================
   CI-3D TOOLS — Floating APP AI Glass Button & Login-Ready Popup Window
   Opens AppliCAD APP AI (https://ai.applicad.app/chat/agent/229) in a
   top-level docked popup window so ZOHO OAuth & Email login work 100%,
   with a Liquid Glass Block fallback modal if a browser blocks popups.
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
    const POPUP_NAME = 'ci3dAppAiPopupWindow';

    let activePopup = null;
    let watchTimer = null;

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
            .ci3d-ai-fab, .ci3d-ai-modal, .ci3d-ai-modal button, .ci3d-ai-modal a {
                -webkit-tap-highlight-color: transparent;
                font-family: 'Prompt', -apple-system, BlinkMacSystemFont, sans-serif;
                box-sizing: border-box;
            }
            .ci3d-ai-fab, .ci3d-ai-modal {
                --ci3d-ai-g1: #9333ea;
                --ci3d-ai-g2: #4f46e5;
                --ci3d-ai-g3: #1d149b;
            }
            [data-theme="dark"] .ci3d-ai-fab,
            body.dark-mode .ci3d-ai-fab,
            [data-theme="dark"] .ci3d-ai-modal,
            body.dark-mode .ci3d-ai-modal {
                --ci3d-ai-g1: #c084fc;
                --ci3d-ai-g2: #818cf8;
                --ci3d-ai-g3: #60a5fa;
            }

            /* --- FLOATING LIQUID GLASS FAB --- */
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
            .ci3d-ai-fab.is-active {
                transform: translateY(-2px);
                box-shadow:
                    0 16px 36px -8px rgba(79, 70, 229, 0.38),
                    0 3px 10px rgba(15, 23, 42, 0.1),
                    inset 0 1.5px 1px rgba(255, 255, 255, 1);
            }
            .ci3d-ai-fab:hover::before,
            .ci3d-ai-fab.is-active::before {
                opacity: 0.82;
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
                transition: box-shadow 0.25s ease;
            }
            .ci3d-ai-fab.is-active .ci3d-ai-fab-dot {
                box-shadow: 0 0 0 5px rgba(34, 197, 94, 0.32);
            }

            /* --- LIQUID GLASS FALLBACK MODAL (ONLY IF POPUP BLOCKER TRIGGERS) --- */
            .ci3d-ai-backdrop {
                position: fixed;
                inset: 0;
                z-index: 10990;
                background: radial-gradient(circle at 52% 46%, rgba(15, 23, 42, 0.16), rgba(15, 23, 42, 0.38));
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 16px;
                opacity: 0;
                pointer-events: none;
                transition: opacity 0.2s ease;
            }
            [data-theme="dark"] .ci3d-ai-backdrop,
            body.dark-mode .ci3d-ai-backdrop {
                background: radial-gradient(circle at 52% 46%, rgba(2, 6, 23, 0.46), rgba(2, 6, 23, 0.72));
            }
            .ci3d-ai-backdrop.open {
                opacity: 1;
                pointer-events: auto;
            }
            .ci3d-ai-modal {
                position: relative;
                width: 100%;
                max-width: 390px;
                padding: 14px;
                border-radius: 26px;
                background: linear-gradient(155deg, rgba(255, 255, 255, 0.84) 0%, rgba(255, 255, 255, 0.66) 58%, rgba(241, 245, 249, 0.74) 100%);
                backdrop-filter: blur(34px) saturate(190%);
                -webkit-backdrop-filter: blur(34px) saturate(190%);
                border: 1.5px solid rgba(255, 255, 255, 0.9);
                box-shadow:
                    0 32px 80px -20px rgba(15, 23, 42, 0.32),
                    inset 0 1.5px 1px rgba(255, 255, 255, 0.96);
                color: #0f172a;
                display: flex;
                flex-direction: column;
                gap: 10px;
                transform: translateY(10px) scale(0.97);
                transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
            }
            .ci3d-ai-backdrop.open .ci3d-ai-modal {
                transform: translateY(0) scale(1);
            }
            [data-theme="dark"] .ci3d-ai-modal,
            body.dark-mode .ci3d-ai-modal {
                background: linear-gradient(155deg, rgba(30, 41, 59, 0.88) 0%, rgba(15, 23, 42, 0.82) 100%);
                border-color: rgba(255, 255, 255, 0.16);
                box-shadow: 0 34px 80px -18px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.22);
                color: #f8fafc;
            }
            .ci3d-ai-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                padding: 10px 12px;
                border-radius: 17px;
                background: rgba(255, 255, 255, 0.66);
                border: 1px solid rgba(255, 255, 255, 0.9);
            }
            [data-theme="dark"] .ci3d-ai-head,
            body.dark-mode .ci3d-ai-head {
                background: rgba(15, 23, 42, 0.54);
                border-color: rgba(255, 255, 255, 0.13);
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
                background: rgba(255, 255, 255, 0.88);
                border: 1px solid rgba(139, 92, 246, 0.24);
                display: flex;
                align-items: center;
                justify-content: center;
                flex-shrink: 0;
            }
            [data-theme="dark"] .ci3d-ai-avatar,
            body.dark-mode .ci3d-ai-avatar {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(167, 139, 250, 0.32);
            }
            .ci3d-ai-title {
                font-size: 14px;
                font-weight: 700;
                line-height: 1.2;
                letter-spacing: 0.02em;
            }
            .ci3d-ai-sub {
                font-size: 11px;
                color: #475569;
                line-height: 1.25;
            }
            [data-theme="dark"] .ci3d-ai-sub,
            body.dark-mode .ci3d-ai-sub {
                color: #94a3b8;
            }
            .ci3d-ai-close {
                width: 30px;
                height: 30px;
                border-radius: 10px;
                border: 1px solid rgba(255, 255, 255, 0.9);
                background: rgba(255, 255, 255, 0.72);
                color: #334155;
                font-size: 13px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                justify-content: center;
            }
            [data-theme="dark"] .ci3d-ai-close,
            body.dark-mode .ci3d-ai-close {
                background: rgba(255, 255, 255, 0.08);
                border-color: rgba(255, 255, 255, 0.16);
                color: #cbd5e1;
            }
            .ci3d-ai-card-body {
                padding: 12px 14px;
                border-radius: 16px;
                background: rgba(255, 255, 255, 0.62);
                border: 1px solid rgba(255, 255, 255, 0.86);
                display: flex;
                flex-direction: column;
                gap: 10px;
                font-size: 12.5px;
                color: #334155;
                line-height: 1.5;
            }
            [data-theme="dark"] .ci3d-ai-card-body,
            body.dark-mode .ci3d-ai-card-body {
                background: rgba(15, 23, 42, 0.5);
                border-color: rgba(255, 255, 255, 0.12);
                color: #cbd5e1;
            }
            .ci3d-ai-launch-btn {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                width: 100%;
                padding: 11px 16px;
                border-radius: 13px;
                border: none;
                background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 55%, #1d4ed8 100%);
                color: #ffffff;
                font-size: 13.5px;
                font-weight: 600;
                text-decoration: none;
                cursor: pointer;
                box-shadow: 0 10px 24px -8px rgba(79, 70, 229, 0.55);
                transition: transform 0.15s ease, filter 0.15s ease;
            }
            .ci3d-ai-launch-btn:hover {
                transform: translateY(-1px);
                filter: brightness(1.06);
            }

            @media (max-width: 640px) {
                .ci3d-ai-fab {
                    right: 14px;
                    bottom: 14px;
                    height: 42px;
                    padding: 0 13px 0 10px;
                    font-size: 12.5px;
                    gap: 6px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function buildWidget() {
        if (document.getElementById('ci3dAiFab')) return;
        injectStyles();

        const fabLogo = createAppAiLogoSvg('ci3dAppAiGradFab', 22);
        const modalLogo = createAppAiLogoSvg('ci3dAppAiGradModal', 23);

        const fab = document.createElement('button');
        fab.id = 'ci3dAiFab';
        fab.type = 'button';
        fab.className = 'ci3d-ai-fab';
        fab.setAttribute('aria-label', 'เปิดแชต APP AI');
        fab.title = 'เปิดหน้าต่างแชต APP AI (ล็อกอิน ZOHO / Email ได้ทันที)';
        fab.innerHTML = `<span class="ci3d-ai-fab-icon">${fabLogo}</span><span>APP AI</span><span class="ci3d-ai-fab-dot" aria-hidden="true"></span>`;

        const backdrop = document.createElement('div');
        backdrop.id = 'ci3dAiFallbackBackdrop';
        backdrop.className = 'ci3d-ai-backdrop';
        backdrop.innerHTML = `
            <div class="ci3d-ai-modal" role="dialog" aria-modal="true" aria-label="APP AI">
                <div class="ci3d-ai-head">
                    <div class="ci3d-ai-brand">
                        <div class="ci3d-ai-avatar">${modalLogo}</div>
                        <div>
                            <div class="ci3d-ai-title">APP AI</div>
                            <div class="ci3d-ai-sub">CI-3D Tools Helper</div>
                        </div>
                    </div>
                    <button type="button" id="ci3dAiModalClose" class="ci3d-ai-close" aria-label="ปิด">✕</button>
                </div>
                <div class="ci3d-ai-card-body">
                    <div>กดปุ่มด้านล่างเพื่อเปิดหน้าต่างแชต <strong>APP AI</strong> โดยตรง (ล็อกอิน ZOHO หรือ Email ได้ทันที)</div>
                    <a id="ci3dAiFallbackLink" class="ci3d-ai-launch-btn" href="${getChatUrl()}" target="_blank" rel="noopener">เปิดแชต APP AI ↗</a>
                </div>
            </div>
        `;

        document.body.appendChild(fab);
        document.body.appendChild(backdrop);

        const fallbackLink = document.getElementById('ci3dAiFallbackLink');

        function closeFallback() {
            backdrop.classList.remove('open');
        }

        function startWatchPopup() {
            if (watchTimer) clearInterval(watchTimer);
            fab.classList.add('is-active');
            watchTimer = setInterval(() => {
                if (!activePopup || activePopup.closed) {
                    activePopup = null;
                    fab.classList.remove('is-active');
                    clearInterval(watchTimer);
                    watchTimer = null;
                }
            }, 900);
        }

        function openPopup() {
            const url = getChatUrl();
            fallbackLink.href = url;

            // Reuse existing popup window if already open
            try {
                if (activePopup && !activePopup.closed) {
                    activePopup.focus();
                    return activePopup;
                }
            } catch (e) {}

            const isMobile = window.innerWidth <= 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
            let win = null;

            if (isMobile) {
                win = window.open(url, POPUP_NAME);
            } else {
                const availW = (window.screen && window.screen.availWidth) ? window.screen.availWidth : window.innerWidth;
                const availH = (window.screen && window.screen.availHeight) ? window.screen.availHeight : window.innerHeight;
                const w = Math.min(460, Math.max(390, Math.round(availW * 0.33)));
                const h = Math.min(760, Math.max(580, availH - 84));
                const baseLeft = typeof window.screenX === 'number' ? window.screenX : (window.screenLeft || 0);
                const baseTop = typeof window.screenY === 'number' ? window.screenY : (window.screenTop || 0);
                const outerW = window.outerWidth || window.innerWidth || availW;
                const outerH = window.outerHeight || window.innerHeight || availH;
                const left = Math.max(0, Math.round(baseLeft + outerW - w - 18));
                const top = Math.max(0, Math.round(baseTop + Math.max(36, (outerH - h) / 2)));
                const features = `popup=yes,width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`;
                win = window.open(url, POPUP_NAME, features);
            }

            if (win) {
                activePopup = win;
                try { win.focus(); } catch (e) {}
                startWatchPopup();
                closeFallback();
                return win;
            }

            // Browser popup blocker prevented window.open -> show Liquid Glass direct launcher
            backdrop.classList.add('open');
            return null;
        }

        fab.addEventListener('click', openPopup);
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeFallback();
        });
        document.getElementById('ci3dAiModalClose').addEventListener('click', closeFallback);
        fallbackLink.addEventListener('click', () => {
            setTimeout(closeFallback, 150);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && backdrop.classList.contains('open')) closeFallback();
        });

        window.openAppAiPopup = openPopup;
        window.openAppAiDrawer = openPopup;
        window.closeAppAiDrawer = closeFallback;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildWidget);
    } else {
        buildWidget();
    }
})();