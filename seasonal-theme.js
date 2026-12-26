/**
 * CI-3D TOOLS — Modular Seasonal & Festival Theme Engine
 * ======================================================
 * วิธีตั้งค่า / เปลี่ยนธีมเทศกาลในอนาคต:
 * 1. แก้ไขใน SEASONAL_CONFIG.themes ด้านล่าง (เปลี่ยน enabled: true และกำหนดวันที่ start / end)
 * 2. ทดสอบดูธีมใดก็ได้ทันทีผ่าน URL โดยไม่ต้องแก้โค้ด เช่น:
 *    - index.html?festival=christmas
 *    - index.html?festival=newyear
 *    - index.html?festival=chinese-newyear
 *    - index.html?festival=songkran
 *    - index.html?festival=off
 * 3. ระบบจะปิดตัวเองอัตโนมัติเมื่อเลยวันที่ end (เวลาประเทศไทย +07:00)
 */
(function () {
    'use strict';

    const SEASONAL_CONFIG = {
        // 'auto' = ทำงานตามช่วงวันที่อัตโนมัติ | หรือบังคับธีม: 'christmas' | 'newyear' | 'chinese-newyear' | 'songkran' | 'off'
        mode: 'auto',

        themes: {
            christmas: {
                enabled: true,
                start: '2026-12-01', // เริ่มแสดง (เวลาไทย +07:00)
                end:   '2027-01-30', // หมดอายุอัตโนมัติสิ้นวันที่ 30 มกราคม 2027 (23:59:59)
                labelTh: 'คริสต์มาส',
                labelEn: 'Festive',
                icon: '❄️',
                options: {
                    heroSnow: true,       // แบบที่ 1: หิมะในแบนเนอร์ + ขอบน้ำแข็งบางๆ
                    santaHat: true,       // แบบที่ 1: หมวกซานต้าบนตัว T ของ TOOL PRODUCTS
                    fairyLights: true,    // แบบที่ 2: สายไฟคริสต์มาสกระพริบใต้แถบเมนู
                    fullPageSnow: true,   // แบบที่ 3: หิมะตกทั่วทั้งหน้า (คลิกทะลุได้)
                    swingingSanta: true,  // ตัวละครซานต้าโหนเชือกไปมา + โปรยหิมะ
                    toggleButton: true    // แบบที่ 3: ปุ่มเปิด/ปิดเอฟเฟกต์
                }
            },

            // --- เตรียมไว้รอแก้ไขสำหรับธีมเทศกาลอื่นๆ ---
            newyear: {
                enabled: false,
                start: '2027-12-31',
                end:   '2028-01-05',
                labelTh: 'ปีใหม่',
                labelEn: 'New Year',
                icon: '✨',
                options: {
                    confetti: true,
                    badgeText: '✨ Happy New Year ✨',
                    toggleButton: true
                }
            },
            'chinese-newyear': {
                enabled: false,
                start: '2027-02-01',
                end:   '2027-02-15',
                labelTh: 'ตรุษจีน',
                labelEn: 'Lunar NY',
                icon: '🏮',
                options: {
                    lanterns: true,
                    petals: true,
                    toggleButton: true
                }
            },
            songkran: {
                enabled: false,
                start: '2027-04-10',
                end:   '2027-04-17',
                labelTh: 'สงกรานต์',
                labelEn: 'Songkran',
                icon: '💦',
                options: {
                    waterDrops: true,
                    blossoms: true,
                    toggleButton: true
                }
            }
        }
    };

    const STORAGE_KEY = 'ci3d_seasonal_disabled_v1';

    function parseThaiDate(dateStr, isEnd) {
        if (!dateStr) return null;
        return new Date(dateStr + (isEnd ? 'T23:59:59+07:00' : 'T00:00:00+07:00'));
    }

    function getUrlOverride() {
        try {
            const params = new URLSearchParams(window.location.search);
            const val = (params.get('festival') || params.get('theme_festival') || '').trim().toLowerCase();
            return val || null;
        } catch (_) {
            return null;
        }
    }

    function resolveActiveTheme() {
        const override = getUrlOverride();
        if (override === 'off' || override === 'none') return null;
        if (override && SEASONAL_CONFIG.themes[override]) {
            return { id: override, config: SEASONAL_CONFIG.themes[override] };
        }

        if (SEASONAL_CONFIG.mode === 'off') return null;
        if (SEASONAL_CONFIG.mode !== 'auto' && SEASONAL_CONFIG.themes[SEASONAL_CONFIG.mode]) {
            return { id: SEASONAL_CONFIG.mode, config: SEASONAL_CONFIG.themes[SEASONAL_CONFIG.mode] };
        }

        const now = new Date();
        for (const [id, cfg] of Object.entries(SEASONAL_CONFIG.themes)) {
            if (!cfg.enabled) continue;
            const start = parseThaiDate(cfg.start, false);
            const end = parseThaiDate(cfg.end, true);
            if ((!start || now >= start) && (!end || now <= end)) {
                return { id, config: cfg };
            }
        }
        return null;
    }

    function getLang() {
        const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
        const saved = (localStorage.getItem('ci3d_lang') || localStorage.getItem('lang') || '').toLowerCase();
        return (saved === 'en' || htmlLang.startsWith('en')) ? 'en' : 'th';
    }

    function isDarkTheme() {
        const dt = document.documentElement.getAttribute('data-theme');
        if (dt === 'dark') return true;
        if (document.body && document.body.classList.contains('dark-mode')) return true;
        return false;
    }

    function isReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function injectStyles() {
        if (document.getElementById('ci3d-seasonal-styles')) return;
        const style = document.createElement('style');
        style.id = 'ci3d-seasonal-styles';
        style.textContent = `
            /* === CI-3D Seasonal Theme Layer === */
            .seasonal-hero-layer {
                position: absolute;
                inset: 0;
                overflow: hidden;
                pointer-events: none;
                z-index: 2;
            }
            .seasonal-frost-edge {
                position: absolute;
                left: 0;
                right: 0;
                bottom: 0;
                height: 16px;
                background: linear-gradient(to top, rgba(224, 242, 254, 0.24), transparent);
                pointer-events: none;
            }

            /* Fairy Lights (Style 2) */
            .seasonal-lights-wrap {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 44px;
                z-index: 4;
                pointer-events: none;
            }
            .seasonal-lights-wrap svg {
                width: 100%;
                height: 44px;
                display: block;
            }
            .seasonal-bulb-a {
                animation: seasonalTwinkle 2.4s ease-in-out infinite;
            }
            .seasonal-bulb-b {
                animation: seasonalTwinkle 2.4s ease-in-out 1.2s infinite;
            }
            @keyframes seasonalTwinkle {
                0%, 100% { opacity: 1; filter: brightness(1.15); }
                50% { opacity: 0.48; filter: brightness(0.8); }
            }

            /* Santa Hat on H1 "T" (Style 1) */
            .seasonal-h1-inner {
                position: relative;
                display: inline-block;
            }
            .seasonal-santa-hat {
                position: absolute;
                top: -17px;
                left: -13px;
                width: 34px;
                height: 30px;
                transform: rotate(-16deg);
                pointer-events: none;
                filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.35));
                z-index: 5;
            }

            /* Swinging Santa Claus + Snow Toss */
            .seasonal-santa-swing {
                position: absolute;
                top: -4px;
                right: 4.5%;
                width: 112px;
                height: 158px;
                transform-origin: 50% 0%;
                animation: seasonalSantaSwing 4.2s ease-in-out infinite;
                pointer-events: none;
                z-index: 6;
                filter: drop-shadow(0 8px 14px rgba(2, 6, 23, 0.38));
            }
            @keyframes seasonalSantaSwing {
                0%   { transform: rotate(-10deg); }
                50%  { transform: rotate(10deg); }
                100% { transform: rotate(-10deg); }
            }
            .seasonal-toss-flake {
                transform-box: fill-box;
                transform-origin: center;
                animation: seasonalSnowToss 2.1s ease-out infinite;
            }
            .seasonal-toss-flake.delay-1 { animation-delay: 0.7s; }
            .seasonal-toss-flake.delay-2 { animation-delay: 1.4s; }
            @keyframes seasonalSnowToss {
                0%   { opacity: 0; transform: translate(0px, 0px) scale(0.5); }
                20%  { opacity: 0.95; transform: translate(-10px, -6px) scale(1); }
                75%  { opacity: 0.75; transform: translate(-28px, 6px) scale(0.9); }
                100% { opacity: 0; transform: translate(-38px, 20px) scale(0.4); }
            }

            /* Full-Page Particle Canvas (Style 3) */
            #ci3dSeasonalCanvas {
                position: fixed;
                inset: 0;
                width: 100vw;
                height: 100vh;
                pointer-events: none;
                z-index: 880;
            }

            /* Floating Toggle Button (Style 3) */
            .seasonal-toggle-btn {
                position: fixed;
                left: 16px;
                bottom: 20px;
                z-index: 950;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 7px 13px;
                border-radius: 999px;
                border: 1px solid rgba(147, 197, 253, 0.42);
                background: rgba(15, 23, 42, 0.86);
                color: #f8fafc;
                font-family: 'Prompt', 'Sarabun', sans-serif;
                font-size: 12.5px;
                font-weight: 500;
                cursor: pointer;
                backdrop-filter: blur(8px);
                -webkit-backdrop-filter: blur(8px);
                box-shadow: 0 6px 18px rgba(15, 23, 42, 0.24);
                transition: transform 0.18s ease, background 0.2s ease, opacity 0.2s ease;
                user-select: none;
            }
            .seasonal-toggle-btn:hover {
                transform: translateY(-2px);
                background: rgba(15, 23, 42, 0.96);
            }
            .seasonal-toggle-btn.is-off {
                background: rgba(100, 116, 139, 0.72);
                border-color: rgba(203, 213, 225, 0.35);
                opacity: 0.84;
            }

            /* Festive Badge (for New Year / future themes) */
            .seasonal-festive-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                margin: 0 auto 8px;
                padding: 4px 14px;
                border-radius: 999px;
                background: linear-gradient(90deg, rgba(239,68,68,0.22), rgba(250,204,21,0.24), rgba(34,197,94,0.22));
                border: 1px solid rgba(253, 224, 71, 0.55);
                color: #fef08a;
                font-size: 12px;
                font-weight: 600;
                position: relative;
                z-index: 4;
            }

            /* Lanterns (Chinese New Year template) */
            .seasonal-lantern {
                position: absolute;
                top: 0;
                width: 48px;
                height: 76px;
                transform-origin: top center;
                animation: seasonalSantaSwing 4.6s ease-in-out infinite;
                pointer-events: none;
                z-index: 5;
            }

            /* Disabled state hides decorative layers smoothly */
            body.ci3d-seasonal-paused .seasonal-hero-layer,
            body.ci3d-seasonal-paused .seasonal-santa-hat,
            body.ci3d-seasonal-paused .seasonal-festive-badge,
            body.ci3d-seasonal-paused #ci3dSeasonalCanvas {
                display: none !important;
            }

            /* Responsive adjustments for Mobile (<= 640px) */
            @media (max-width: 640px) {
                .seasonal-lights-wrap {
                    height: 32px;
                }
                .seasonal-lights-wrap svg {
                    height: 32px;
                }
                .seasonal-santa-hat {
                    width: 24px;
                    height: 21px;
                    top: -12px;
                    left: -10px;
                }
                .seasonal-santa-swing {
                    width: 66px;
                    height: 94px;
                    right: 4px;
                    top: 6px;
                }
                .seasonal-toggle-btn {
                    left: 12px;
                    bottom: 16px;
                    padding: 6px 11px;
                    font-size: 11.5px;
                }
            }

            @media (prefers-reduced-motion: reduce) {
                .seasonal-bulb-a,
                .seasonal-bulb-b,
                .seasonal-santa-swing,
                .seasonal-toss-flake,
                .seasonal-lantern {
                    animation: none !important;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function buildFairyLightsSvg(bulbCount) {
        const colors = ['#facc15', '#ef4444', '#22c55e', '#38bdf8', '#fb923c'];
        const width = 1440;
        const segW = width / 8;
        let wire = 'M 0 4';
        for (let s = 0; s < 8; s++) {
            const x1 = s * segW + segW / 2;
            const x2 = (s + 1) * segW;
            wire += ` Q ${x1} 24, ${x2} 5`;
        }
        let bulbs = '';
        for (let i = 0; i < bulbCount; i++) {
            const x = ((i + 0.5) * (width / bulbCount));
            const localT = ((x % segW) / segW);
            const sag = 4 + Math.sin(localT * Math.PI) * 12;
            const c = colors[i % colors.length];
            const cls = i % 2 === 0 ? 'seasonal-bulb-a' : 'seasonal-bulb-b';
            bulbs += `
                <g class="${cls}">
                    <circle cx="${x.toFixed(1)}" cy="${(sag + 10).toFixed(1)}" r="13" fill="${c}" opacity="0.24"/>
                    <rect x="${(x - 2.5).toFixed(1)}" y="${sag.toFixed(1)}" width="5" height="5" rx="1" fill="#334155"/>
                    <ellipse cx="${x.toFixed(1)}" cy="${(sag + 10).toFixed(1)}" rx="4.8" ry="7.2" fill="${c}" stroke="rgba(255,255,255,0.65)" stroke-width="0.9"/>
                    <circle cx="${(x - 1.4).toFixed(1)}" cy="${(sag + 8).toFixed(1)}" r="1.4" fill="#ffffff" opacity="0.85"/>
                </g>
            `;
        }
        return `<svg viewBox="0 0 1440 44" preserveAspectRatio="none" aria-hidden="true">
            <path d="${wire}" fill="none" stroke="rgba(226,232,240,0.45)" stroke-width="2"/>
            ${bulbs}
        </svg>`;
    }

    function buildSwingingSantaSvg() {
        return `<svg viewBox="0 0 120 168" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <!-- Candy-cane rope hanging from top -->
            <line x1="64" y1="0" x2="64" y2="66" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
            <line x1="64" y1="0" x2="64" y2="66" stroke="#dc2626" stroke-width="4" stroke-dasharray="7 7" stroke-linecap="round"/>

            <!-- Tossed sparkling snowballs / snowflakes from Santa's left hand -->
            <g class="seasonal-toss-flake">
                <circle cx="24" cy="96" r="4.2" fill="#ffffff"/>
                <circle cx="24" cy="96" r="7.5" fill="#bae6fd" opacity="0.35"/>
            </g>
            <g class="seasonal-toss-flake delay-1">
                <path d="M16 106v8M12 110h8M13.2 107.2l5.6 5.6M18.8 107.2l-5.6 5.6" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
            </g>
            <g class="seasonal-toss-flake delay-2">
                <circle cx="28" cy="104" r="3" fill="#e0f2fe"/>
            </g>

            <!-- Boots (dangling playfully) -->
            <g transform="rotate(-8 64 134)">
                <rect x="48" y="128" width="12" height="16" rx="4" fill="#b91c1c"/>
                <rect x="64" y="128" width="12" height="16" rx="4" fill="#b91c1c"/>
                <path d="M44 142 C44 138, 60 138, 60 144 C60 148, 43 148, 44 142 Z" fill="#1e293b"/>
                <path d="M64 142 C64 138, 81 138, 81 144 C81 148, 64 148, 64 142 Z" fill="#1e293b"/>
            </g>

            <!-- Santa Coat / Body -->
            <ellipse cx="64" cy="108" rx="23" ry="25" fill="#dc2626"/>
            <!-- White fur trim bottom -->
            <rect x="41" y="122" width="46" height="9" rx="4.5" fill="#ffffff"/>
            <!-- Belt & gold buckle -->
            <rect x="42" y="109" width="44" height="7" rx="2" fill="#1e293b"/>
            <rect x="57" y="107" width="14" height="11" rx="2.5" fill="#facc15" stroke="#ca8a04" stroke-width="1.2"/>
            <rect x="61" y="110" width="6" height="5" rx="1" fill="#1e293b"/>

            <!-- Right arm holding the rope -->
            <path d="M76 92 C86 82, 82 68, 67 64" stroke="#dc2626" stroke-width="11" stroke-linecap="round"/>
            <circle cx="65" cy="64" r="6.5" fill="#1e293b"/>
            <circle cx="71" cy="70" r="4.5" fill="#ffffff"/>

            <!-- Left arm tossing snow -->
            <path d="M46 96 C34 94, 30 98, 28 96" stroke="#dc2626" stroke-width="10" stroke-linecap="round"/>
            <circle cx="33" cy="96" r="4.5" fill="#ffffff"/>
            <circle cx="27" cy="96" r="5.5" fill="#1e293b"/>

            <!-- Santa Head -->
            <circle cx="62" cy="78" r="15" fill="#fde6d2"/>
            <!-- Rosy cheeks -->
            <circle cx="54" cy="80" r="2.8" fill="#fca5a5" opacity="0.7"/>
            <circle cx="70" cy="80" r="2.8" fill="#fca5a5" opacity="0.7"/>
            <!-- Eyes -->
            <circle cx="57" cy="75" r="2" fill="#0f172a"/>
            <circle cx="67" cy="75" r="2" fill="#0f172a"/>
            <!-- Beard -->
            <path d="M47 79 C46 96, 55 103, 62 103 C69 103, 78 96, 77 79 C72 84, 67 83, 62 83 C57 83, 52 84, 47 79 Z" fill="#ffffff"/>
            <!-- Nose -->
            <circle cx="62" cy="79" r="3" fill="#f87171"/>

            <!-- Santa Hat -->
            <path d="M47 70 C50 52, 74 48, 86 58 C78 62, 76 66, 77 70 Z" fill="#dc2626"/>
            <rect x="45" y="66" width="34" height="8" rx="4" fill="#ffffff"/>
            <circle cx="87" cy="60" r="5" fill="#ffffff"/>
        </svg>`;
    }

    function attachSantaHat(hero) {
        const h1 = hero.querySelector('h1');
        if (!h1 || h1.querySelector('.seasonal-santa-hat')) return;
        const inner = document.createElement('span');
        inner.className = 'seasonal-h1-inner';
        while (h1.firstChild) {
            inner.appendChild(h1.firstChild);
        }
        const hat = document.createElement('span');
        hat.className = 'seasonal-santa-hat';
        hat.setAttribute('aria-hidden', 'true');
        hat.innerHTML = `<svg viewBox="0 0 64 56" width="100%" height="100%">
            <path d="M12 40 C16 14, 38 6, 54 16 C44 20, 42 30, 46 40 Z" fill="#dc2626"/>
            <path d="M22 24 C30 14, 42 12, 54 16" stroke="#f87171" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <rect x="7" y="36" width="44" height="12" rx="6" fill="#ffffff"/>
            <circle cx="55" cy="18" r="6.5" fill="#ffffff"/>
        </svg>`;
        inner.appendChild(hat);
        h1.appendChild(inner);
    }

    function startParticleCanvas(themeId) {
        if (document.getElementById('ci3dSeasonalCanvas')) return;
        const canvas = document.createElement('canvas');
        canvas.id = 'ci3dSeasonalCanvas';
        canvas.setAttribute('aria-hidden', 'true');
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let w = 0;
        let h = 0;
        let heroBottom = 280;
        let particles = [];
        let rafId = null;

        function measure() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const hero = document.getElementById('heroHeader') || document.querySelector('header.hero');
            heroBottom = hero ? hero.getBoundingClientRect().bottom : 260;

            const isMobile = w <= 640;
            const targetCount = themeId === 'christmas'
                ? (isMobile ? 28 : 54)
                : (isMobile ? 20 : 38);

            if (particles.length !== targetCount) {
                particles = [];
                for (let i = 0; i < targetCount; i++) {
                    particles.push(createParticle(true));
                }
            }
        }

        function createParticle(randomY) {
            const isHeroFlake = Math.random() < 0.32;
            return {
                x: Math.random() * (w || 1200),
                y: randomY ? Math.random() * (h || 800) : -12,
                r: isHeroFlake ? (2 + Math.random() * 3.2) : (1.8 + Math.random() * 3.4),
                speedY: 0.45 + Math.random() * 0.95,
                speedX: (Math.random() - 0.5) * 0.4,
                phase: Math.random() * Math.PI * 2,
                phaseSpeed: 0.012 + Math.random() * 0.018,
                opacity: 0.35 + Math.random() * 0.55,
                isCrystal: Math.random() < 0.24,
                hue: ['#facc15', '#ef4444', '#38bdf8', '#22c55e', '#f472b6'][Math.floor(Math.random() * 5)]
            };
        }

        function drawCrystal(x, y, size, color, alpha) {
            ctx.save();
            ctx.translate(x, y);
            ctx.strokeStyle = color;
            ctx.globalAlpha = alpha;
            ctx.lineWidth = 1.1;
            for (let k = 0; k < 3; k++) {
                ctx.rotate(Math.PI / 3);
                ctx.beginPath();
                ctx.moveTo(-size, 0);
                ctx.lineTo(size, 0);
                ctx.stroke();
            }
            ctx.restore();
        }

        function drawFrame() {
            if (document.hidden || document.body.classList.contains('ci3d-seasonal-paused')) {
                rafId = requestAnimationFrame(drawFrame);
                return;
            }
            ctx.clearRect(0, 0, w, h);

            const hero = document.getElementById('heroHeader') || document.querySelector('header.hero');
            heroBottom = hero ? hero.getBoundingClientRect().bottom : 260;
            const dark = isDarkTheme();
            const reduced = isReducedMotion();

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                if (!reduced) {
                    p.phase += p.phaseSpeed;
                    p.y += p.speedY;
                    p.x += p.speedX + Math.sin(p.phase) * 0.35;
                    if (p.y > h + 14) {
                        p.y = -10;
                        p.x = Math.random() * w;
                    }
                    if (p.x < -14) p.x = w + 10;
                    if (p.x > w + 14) p.x = -10;
                }

                const inHero = p.y <= heroBottom;

                if (themeId === 'christmas') {
                    const color = (inHero || dark) ? '#ffffff' : '#60a5fa';
                    const alpha = (inHero || dark) ? p.opacity : p.opacity * 0.58;
                    if (p.isCrystal) {
                        drawCrystal(p.x, p.y, p.r * 2.1, color, alpha);
                    } else {
                        ctx.save();
                        ctx.globalAlpha = alpha;
                        ctx.fillStyle = color;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.restore();
                    }
                } else if (themeId === 'chinese-newyear') {
                    ctx.save();
                    ctx.globalAlpha = p.opacity * 0.8;
                    ctx.fillStyle = i % 3 === 0 ? '#facc15' : '#fb7185';
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.phase);
                    ctx.beginPath();
                    ctx.ellipse(0, 0, p.r * 1.5, p.r * 0.8, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else if (themeId === 'songkran') {
                    ctx.save();
                    ctx.globalAlpha = p.opacity * 0.72;
                    ctx.fillStyle = i % 4 === 0 ? '#facc15' : '#38bdf8';
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r * 1.1, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                } else {
                    // newyear confetti
                    ctx.save();
                    ctx.globalAlpha = p.opacity * 0.82;
                    ctx.fillStyle = p.hue;
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.phase * 1.4);
                    ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
                    ctx.restore();
                }
            }

            if (!reduced) {
                rafId = requestAnimationFrame(drawFrame);
            }
        }

        measure();
        drawFrame();
        window.addEventListener('resize', measure, { passive: true });
    }

    function createToggleButton(themeId, cfg) {
        if (document.getElementById('ci3dSeasonalToggle')) return;
        const btn = document.createElement('button');
        btn.id = 'ci3dSeasonalToggle';
        btn.type = 'button';
        btn.className = 'seasonal-toggle-btn';

        let paused = false;
        try {
            paused = localStorage.getItem(STORAGE_KEY) === '1';
        } catch (_) {}

        function renderBtn() {
            const lang = getLang();
            const name = lang === 'en' ? (cfg.labelEn || 'Festive') : (cfg.labelTh || 'เทศกาล');
            const stateText = paused
                ? (lang === 'en' ? 'OFF' : 'ปิด')
                : (lang === 'en' ? 'ON' : 'เปิด');
            btn.classList.toggle('is-off', paused);
            btn.setAttribute('aria-pressed', String(!paused));
            btn.setAttribute('title', lang === 'en' ? 'Toggle seasonal animation' : 'เปิด/ปิดแอนิเมชันเทศกาล');
            btn.innerHTML = `<span aria-hidden="true">${cfg.icon || '✨'}</span><span>${name}: ${stateText}</span>`;
            document.body.classList.toggle('ci3d-seasonal-paused', paused);
        }

        btn.addEventListener('click', function () {
            paused = !paused;
            try {
                localStorage.setItem(STORAGE_KEY, paused ? '1' : '0');
            } catch (_) {}
            renderBtn();
        });

        // Re-label if user switches TH/EN
        const obs = new MutationObserver(renderBtn);
        obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

        document.body.appendChild(btn);
        renderBtn();
    }

    function mountChristmas(hero, cfg) {
        const opts = cfg.options || {};
        const layer = document.createElement('div');
        layer.className = 'seasonal-hero-layer';
        layer.setAttribute('aria-hidden', 'true');

        if (opts.fairyLights) {
            const lightsWrap = document.createElement('div');
            lightsWrap.className = 'seasonal-lights-wrap';
            const isMobile = window.innerWidth <= 640;
            lightsWrap.innerHTML = buildFairyLightsSvg(isMobile ? 12 : 24);
            layer.appendChild(lightsWrap);
        }

        if (opts.swingingSanta) {
            const santa = document.createElement('div');
            santa.className = 'seasonal-santa-swing';
            santa.innerHTML = buildSwingingSantaSvg();
            layer.appendChild(santa);
        }

        if (opts.heroSnow) {
            const frost = document.createElement('div');
            frost.className = 'seasonal-frost-edge';
            layer.appendChild(frost);
        }

        hero.insertBefore(layer, hero.firstChild);

        if (opts.santaHat) {
            attachSantaHat(hero);
        }

        if (opts.fullPageSnow || opts.heroSnow) {
            startParticleCanvas('christmas');
        }

        if (opts.toggleButton) {
            createToggleButton('christmas', cfg);
        }
    }

    function mountGenericFestival(hero, id, cfg) {
        const opts = cfg.options || {};
        if (opts.badgeText) {
            const h1 = hero.querySelector('h1');
            if (h1) {
                const badge = document.createElement('div');
                badge.className = 'seasonal-festive-badge';
                badge.textContent = opts.badgeText;
                h1.parentNode.insertBefore(badge, h1);
            }
        }
        if (opts.lanterns) {
            const layer = document.createElement('div');
            layer.className = 'seasonal-hero-layer';
            layer.innerHTML = ['left:4%', 'right:4%'].map(pos => `
                <div class="seasonal-lantern" style="${pos}">
                    <svg viewBox="0 0 48 76" width="48" height="76">
                        <line x1="24" y1="0" x2="24" y2="14" stroke="#facc15" stroke-width="2"/>
                        <rect x="16" y="14" width="16" height="5" rx="2" fill="#facc15"/>
                        <ellipse cx="24" cy="36" rx="18" ry="18" fill="#dc2626" stroke="#facc15" stroke-width="1.5"/>
                        <rect x="16" y="53" width="16" height="5" rx="2" fill="#facc15"/>
                        <line x1="24" y1="58" x2="24" y2="74" stroke="#ef4444" stroke-width="3"/>
                    </svg>
                </div>
            `).join('');
            hero.insertBefore(layer, hero.firstChild);
        }
        startParticleCanvas(id);
        if (opts.toggleButton) {
            createToggleButton(id, cfg);
        }
    }

    function init() {
        const active = resolveActiveTheme();
        if (!active) return;

        const hero = document.getElementById('heroHeader') || document.querySelector('header.hero');
        if (!hero) return;

        injectStyles();

        if (active.id === 'christmas') {
            mountChristmas(hero, active.config);
        } else {
            mountGenericFestival(hero, active.id, active.config);
        }

        // Expose helper for easy inspection / future admin integration
        window.CI3D_SEASONAL = {
            activeTheme: active.id,
            config: SEASONAL_CONFIG
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
