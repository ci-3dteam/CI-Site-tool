function renderNavbar(basePath) {
    if (!document.getElementById('ci3d-brand-fonts')) {
        const fontLink = document.createElement('link');
        fontLink.id = 'ci3d-brand-fonts';
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Space+Grotesk:wght@700&display=swap';
        document.head.appendChild(fontLink);
    }

    const curPath = (window.location.pathname || '').toLowerCase();
    const isLearn = curPath.includes('learn.html') || curPath.includes('learn-channels.html');
    const isCommunity = curPath.includes('community.html');
    const isAbout = curPath.includes('about.html');
    const isAdmin = curPath.includes('admin.html');
    const isProducts = !isLearn && !isCommunity && !isAbout && !isAdmin;

    // Structured navigation definition (shared cleanly between desktop & mobile drawer)
    // Any item without `children` (empty or omitted) renders as a direct link with NO dropdown arrow.
    const navSections = [
        {
            id: 'products',
            label: 'PRODUCTS',
            href: `${basePath}index.html`,
            active: isProducts,
            groups: [
                {
                    header: 'BIM & งานออกแบบสถาปัตย์',
                    items: [
                        { label: 'ARCHICAD', href: `${basePath}products/archicad.html`, badge: 'BIM' },
                        { label: 'SOLIBRI', href: `${basePath}products/solibri.html`, badge: 'Checking' },
                        { label: 'SKETCHUP', href: `${basePath}products/sketchup.html`, badge: '3D' },
                        { label: 'RENDER', href: `${basePath}products/render.html`, badge: '3D & VR' },
                        { label: 'MATTERPORT', href: `${basePath}products/matterport.html`, badge: '3D Scan' }
                    ]
                },
                {
                    header: 'วิศวกรรม & บริหารโครงการ',
                    items: [
                        { label: 'PROTA Structure', href: `${basePath}products/prota.html` },
                        { label: 'IDEA STATICA', href: `${basePath}products/idea-statica.html` },
                        { label: 'PRIMAVERA P6', href: `${basePath}products/primavera-p6.html` },
                        { label: 'SITE AROUND', href: `${basePath}products/site-around.html` }
                    ]
                },
                {
                    header: 'CAD, เอกสาร & เครื่องมือเสริม',
                    items: [
                        { label: 'GSTARCAD', href: `${basePath}products/gstarcad.html`, badge: '2D/3D' },
                        { label: 'BLUEBEAM', href: `${basePath}products/bluebeam.html` },
                        { label: 'FOXIT TOOLS', href: `${basePath}products/foxit-tools.html` },
                        { label: 'UTILITY TOOLS', href: `${basePath}products/utilities.html`, badge: 'อื่นๆ' }
                    ]
                }
            ]
        },
        {
            id: 'learn',
            label: 'LEARN & TRAINING',
            href: `${basePath}learn.html`,
            active: isLearn,
            groups: [
                {
                    header: 'สื่อการเรียนรู้ (แยกตามรูปแบบ)',
                    items: [
                        { label: 'สื่อการเรียนรู้ทั้งหมด', href: `${basePath}learn.html`, badge: 'All' },
                        { label: 'วีดีโอสัมมนา', href: `${basePath}learn.html?tab=seminar`, badge: 'Seminar' },
                        { label: 'วิดีโอการสอน', href: `${basePath}learn.html?tab=video`, badge: 'YouTube' },
                        { label: 'คอร์สออนไลน์ e-Learning', href: `${basePath}learn.html?tab=elearning` },
                        { label: 'AppliCAD ALS Center', href: `${basePath}learn.html?tab=als` }
                    ]
                },
                {
                    header: 'ช่องทางการเรียนรู้อย่างเป็นทางการ',
                    items: [
                        { label: 'รวมช่องทางทางการทั้งหมด', href: `${basePath}learn-channels.html`, badge: 'Official' },
                        { label: 'Solibri Users', href: `${basePath}learn-channels.html#solibri-users`, badge: 'YouTube' },
                        { label: 'AppliCAD e-Learning', href: `${basePath}learn-channels.html#elearning`, badge: 'ALS' },
                        { label: 'เพจ / กลุ่ม Facebook', href: `${basePath}learn-channels.html#facebook-group`, badge: 'Facebook' }
                    ]
                }
            ]
        },
        {
            id: 'community',
            label: 'COMMUNITY',
            href: `${basePath}community.html`,
            active: isCommunity,
            groups: [
                {
                    header: 'สังคม & คอมมูนิตี้งานช่าง',
                    items: [
                        { label: 'กลุ่ม Facebook BIM การช่าง', href: `${basePath}community.html#bim-karnchang-group`, badge: 'Active' },
                        { label: 'AppliCAD AEC Community', href: `${basePath}community.html#applicad-community` },
                        { label: 'เว็บบอร์ดถาม-ตอบ CI-3D', href: `${basePath}community.html#qna-forum` },
                        { label: 'BIM Tips & เทมเพลตแจกฟรี', href: `${basePath}community.html#bim-tips`, badge: 'Free' }
                    ]
                }
            ]
        },
        {
            id: 'about',
            label: 'ABOUT US',
            href: `${basePath}about.html`,
            active: isAbout,
            groups: [
                {
                    header: 'ข้อมูลองค์กร & ติดต่อ',
                    items: [
                        { label: 'ติดต่อฝ่ายบริการและสนับสนุนลูกค้า', href: `${basePath}about.html#contact`, badge: 'Contact' },
                        { label: 'Release Update', href: `${basePath}about.html#updates` }
                    ]
                }
            ]
        }
    ];

    const chevronDownSvg = `<svg class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6" /></svg>`;

    const desktopNavHTML = navSections.map(sec => {
        const hasDropdown = Array.isArray(sec.groups) && sec.groups.some(g => g.items && g.items.length > 0);
        if (!hasDropdown) {
            return `<li><a href="${sec.href}" class="dropbtn ${sec.active ? 'active' : ''}">${sec.label}</a></li>`;
        }
        const groupsHTML = sec.groups.map((grp, idx) => {
            const divider = idx > 0 ? '<div class="dropdown-divider"></div>' : '';
            const header = grp.header ? `<div class="dropdown-header">${grp.header}</div>` : '';
            const items = grp.items.map(it =>
                `<a href="${it.href}"><span>${it.label}</span>${it.badge ? `<span class="badge">${it.badge}</span>` : ''}</a>`
            ).join('');
            return `${divider}${header}${items}`;
        }).join('');

        return `
            <li class="dropdown nav-dropdown" data-nav-id="${sec.id}">
                <button type="button" class="dropbtn ${sec.active ? 'active' : ''}" aria-haspopup="true" aria-expanded="false">${sec.label} ${chevronDownSvg}</button>
                <div class="dropdown-content">${groupsHTML}</div>
            </li>
        `;
    }).join('');

    const mobileAccordionHTML = navSections.map(sec => {
        const hasDropdown = Array.isArray(sec.groups) && sec.groups.some(g => g.items && g.items.length > 0);
        if (!hasDropdown) {
            return `
                <div class="mobile-acc-item">
                    <a href="${sec.href}" class="mobile-acc-trigger mobile-acc-direct ${sec.active ? 'active' : ''}">
                        <span>${sec.label}</span>
                    </a>
                </div>
            `;
        }
        const groupsHTML = sec.groups.map((grp, idx) => {
            const header = grp.header ? `<div class="mobile-acc-group-title">${grp.header}</div>` : '';
            const items = grp.items.map(it =>
                `<a href="${it.href}" class="mobile-acc-sublink"><span>${it.label}</span>${it.badge ? `<span class="mobile-acc-badge">${it.badge}</span>` : ''}</a>`
            ).join('');
            return `${idx > 0 ? '<div class="mobile-acc-divider"></div>' : ''}${header}${items}`;
        }).join('');

        return `
            <div class="mobile-acc-item" data-acc-id="${sec.id}">
                <button type="button" class="mobile-acc-trigger ${sec.active ? 'active' : ''}" aria-expanded="false">
                    <span>${sec.label}</span>
                    ${chevronDownSvg}
                </button>
                <div class="mobile-acc-panel" aria-hidden="true">
                    <div class="mobile-acc-panel-inner">
                        ${groupsHTML}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    const navbarHTML = `
    <style>
        /* Option 1: Full-Width Floating Glass Capsule Navbar (Unified Light & Dark Theme) */
        #navbar-placeholder {
            position: -webkit-sticky;
            position: sticky;
            top: 0;
            z-index: 9999;
            display: block;
            width: 100%;
            padding: 8px 14px;
            background: transparent;
            pointer-events: none;
            box-sizing: border-box;
        }

        #navbar-placeholder,
        #navbar-placeholder *,
        #navbar-placeholder *::before,
        #navbar-placeholder *::after {
            -webkit-tap-highlight-color: transparent !important;
        }

        #navbar-placeholder a,
        #navbar-placeholder a:hover,
        #navbar-placeholder a:focus,
        #navbar-placeholder button:focus {
            text-decoration: none !important;
        }

        #navbar-placeholder a:focus:not(:focus-visible),
        #navbar-placeholder button:focus:not(:focus-visible) {
            outline: none !important;
        }

        @media (hover: none), (pointer: coarse) {
            #navbar-placeholder a:focus,
            #navbar-placeholder a:focus-visible,
            #navbar-placeholder button:focus,
            #navbar-placeholder button:focus-visible {
                outline: none !important;
            }
        }

        .top-nav {
            position: relative !important;
            top: auto !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            height: 56px !important;
            padding: 0 18px !important;
            border-radius: 13px;
            background: rgba(255, 255, 255, 0.93) !important;
            backdrop-filter: blur(14px);
            -webkit-backdrop-filter: blur(14px);
            border: 1px solid #dbe3ee !important;
            box-shadow: 0 8px 22px -12px rgba(15, 23, 42, 0.16), 0 2px 5px rgba(15, 23, 42, 0.04) !important;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            pointer-events: auto;
            box-sizing: border-box;
            transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }

        [data-theme="dark"] .top-nav {
            background: rgba(30, 41, 59, 0.92) !important;
            border-color: #334155 !important;
            box-shadow: 0 10px 26px -12px rgba(0, 0, 0, 0.58) !important;
        }

        /* Left group: Brand + Clear Divider + Left-aligned Nav Links */
        .top-nav .brand-container {
            display: flex;
            align-items: center;
            gap: 0 !important;
            min-width: 0;
            flex-shrink: 1;
        }

        .nav-brand-sep {
            display: inline-block;
            width: 1.5px;
            height: 24px;
            background: #cbd5e1;
            border-radius: 2px;
            margin: 0 clamp(14px, 1.8vw, 24px);
            flex-shrink: 0;
        }

        [data-theme="dark"] .nav-brand-sep {
            background: #334155;
        }

        /* Architectural Swiss Wordmark (CI3D | TOOLS) */
        .brand.brand-c1 {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none !important;
            user-select: none;
            color: #0f172a;
            flex-shrink: 0;
        }

        .brand.brand-c1 .c1-main {
            position: relative;
            font-family: 'Space Grotesk', 'Prompt', sans-serif;
            font-weight: 700;
            font-size: 19px;
            letter-spacing: -0.04em;
            line-height: 1;
            color: #0f172a;
            display: inline-flex;
            align-items: baseline;
            padding-left: 10px;
            transition: color 0.2s ease;
        }

        .brand.brand-c1 .c1-origin {
            position: absolute;
            left: 0;
            top: -1px;
            width: 7px;
            height: 7px;
            border-top: 2px solid #ea580c;
            border-left: 2px solid #ea580c;
            transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .brand.brand-c1:hover .c1-origin {
            transform: translate(-1.5px, -1.5px);
        }

        .brand.brand-c1 .c1-rule {
            width: 1px;
            height: 17px;
            background: #cbd5e1;
            flex-shrink: 0;
        }

        .brand.brand-c1 .c1-sub {
            font-family: 'IBM Plex Mono', monospace;
            font-size: 10.5px;
            font-weight: 500;
            letter-spacing: 0.22em;
            color: #475569;
            padding-top: 1px;
            line-height: 1;
            transition: color 0.2s ease;
        }

        .brand.brand-c1:hover .c1-sub {
            color: #0f172a;
        }

        [data-theme="dark"] .brand.brand-c1,
        [data-theme="dark"] .brand.brand-c1 .c1-main {
            color: #f8fafc;
        }

        [data-theme="dark"] .brand.brand-c1 .c1-origin {
            border-color: #fb923c;
        }

        [data-theme="dark"] .brand.brand-c1 .c1-rule {
            background: #475569;
        }

        [data-theme="dark"] .brand.brand-c1 .c1-sub {
            color: #94a3b8;
        }

        [data-theme="dark"] .brand.brand-c1:hover .c1-sub {
            color: #f8fafc;
        }

        /* Capsule Pill Nav Links (Left-Aligned) */
        .top-nav .nav-links {
            display: flex;
            align-items: center;
            gap: 4px !important;
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .top-nav .nav-links li > a.dropbtn,
        .top-nav .nav-links li > button.dropbtn {
            padding: 7px 13px !important;
            border-radius: 9px;
            border: none;
            background: transparent;
            font-family: 'Prompt', sans-serif;
            font-size: 13px !important;
            font-weight: 400;
            color: #475569;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            white-space: nowrap;
            cursor: pointer;
            transition: background-color 0.18s ease, color 0.18s ease;
        }

        .top-nav .nav-links li > a.dropbtn::after,
        .top-nav .nav-links li > button.dropbtn::after {
            display: none !important;
        }

        .top-nav .nav-links li > .dropbtn .nav-chevron {
            transition: transform 0.2s ease;
        }

        .top-nav .nav-links li.dropdown.open > .dropbtn .nav-chevron {
            transform: rotate(180deg);
        }

        .top-nav .nav-links li > a.dropbtn:hover,
        .top-nav .nav-links li > button.dropbtn:hover,
        .top-nav .nav-links li.dropdown.open > button.dropbtn {
            background-color: rgba(15, 23, 42, 0.06);
            color: #0f172a;
        }

        .top-nav .nav-links li > a.dropbtn.active,
        .top-nav .nav-links li > button.dropbtn.active,
        .top-nav .nav-links li.dropdown.open > button.dropbtn.active {
            background-color: rgba(37, 99, 235, 0.10);
            color: #1d4ed8;
            font-weight: 500;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn,
        [data-theme="dark"] .top-nav .nav-links li > button.dropbtn {
            color: #cbd5e1;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn:hover,
        [data-theme="dark"] .top-nav .nav-links li > button.dropbtn:hover,
        [data-theme="dark"] .top-nav .nav-links li.dropdown.open > button.dropbtn {
            background-color: rgba(255, 255, 255, 0.09);
            color: #ffffff;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn.active,
        [data-theme="dark"] .top-nav .nav-links li > button.dropbtn.active {
            background-color: rgba(59, 130, 246, 0.22);
            color: #93c5fd;
        }

        /* Full-page subtle dimmed backdrop when top menu / mobile drawer is open */
        .ci3d-nav-backdrop {
            position: fixed;
            inset: 0;
            z-index: 9990;
            background: rgba(15, 23, 42, 0.44);
            backdrop-filter: blur(2.5px);
            -webkit-backdrop-filter: blur(2.5px);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 0.2s ease, visibility 0.2s ease;
        }

        [data-theme="dark"] .ci3d-nav-backdrop {
            background: rgba(2, 6, 23, 0.64);
        }

        .ci3d-nav-backdrop.open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }

        /* Right Actions */
        .top-nav .right-actions {
            display: flex;
            align-items: center;
            gap: 10px !important;
            flex-shrink: 0;
        }

        .top-nav .search-container {
            height: 34px !important;
            width: clamp(148px, 16vw, 220px) !important;
            padding: 0 8px 0 11px !important;
            border-radius: 9px !important;
            background-color: #f1f5f9 !important;
            border: 1px solid #e2e8f0 !important;
            display: flex;
            align-items: center;
            gap: 6px;
        }

        .top-nav .search-container:focus-within {
            background-color: #ffffff !important;
            border-color: var(--accent-color) !important;
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
        }

        [data-theme="dark"] .top-nav .search-container {
            background-color: #0f172a !important;
            border-color: #334155 !important;
        }

        [data-theme="dark"] .top-nav .search-container:focus-within {
            background-color: #0b1120 !important;
            border-color: #3b82f6 !important;
        }

        .top-nav .search-icon {
            width: 15px;
            height: 15px;
            margin-right: 2px;
            flex-shrink: 0;
        }

        .top-nav .lang-toggle-btn {
            height: 34px;
            padding: 0 9px;
            border-radius: 9px;
            border: 1px solid #e2e8f0;
            background: rgba(255, 255, 255, 0.92);
            color: #475569;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 5px;
            cursor: pointer;
            font-family: 'Prompt', sans-serif;
            font-size: 11.5px;
            font-weight: 500;
            letter-spacing: 0.04em;
            line-height: 1;
            white-space: nowrap;
            flex-shrink: 0;
            box-sizing: border-box;
            transition: all 0.18s ease;
        }

        .top-nav .lang-toggle-btn .lang-globe-icon {
            width: 14px;
            height: 14px;
            flex-shrink: 0;
        }

        .top-nav .lang-toggle-btn .lang-toggle-code {
            display: inline-block;
            min-width: 18px;
            text-align: center;
        }

        @media (hover: hover) and (pointer: fine) {
            .top-nav .lang-toggle-btn:hover,
            .top-nav .lang-toggle-btn:focus-visible {
                border-color: var(--accent-color);
                color: var(--accent-color);
                background: rgba(37, 99, 235, 0.06);
                outline: none;
            }

            [data-theme="dark"] .top-nav .lang-toggle-btn:hover,
            [data-theme="dark"] .top-nav .lang-toggle-btn:focus-visible {
                border-color: #60a5fa;
                color: #93c5fd;
                background: rgba(59, 130, 246, 0.14);
            }
        }

        [data-theme="dark"] .top-nav .lang-toggle-btn {
            background: rgba(15, 23, 42, 0.92);
            border-color: #334155;
            color: #cbd5e1;
        }

        .top-nav .profile-dropdown .icon-btn,
        .mobile-menu-btn {
            width: 34px;
            height: 34px;
            padding: 0;
            border-radius: 9px;
            border: 1px solid #e2e8f0;
            background: #ffffff;
            color: #475569;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 0.18s ease;
        }

        .mobile-menu-btn {
            display: none;
        }

        .top-nav .profile-dropdown .icon-btn svg,
        .mobile-menu-btn svg {
            width: 17px;
            height: 17px;
        }

        .top-nav .profile-dropdown .icon-btn:hover,
        .top-nav .profile-dropdown.open .icon-btn,
        .mobile-menu-btn:hover,
        .mobile-menu-btn.is-open {
            border-color: var(--accent-color);
            color: var(--accent-color);
            background: rgba(37, 99, 235, 0.06);
        }

        [data-theme="dark"] .top-nav .profile-dropdown .icon-btn,
        [data-theme="dark"] .mobile-menu-btn {
            background: #0f172a;
            border-color: #334155;
            color: #cbd5e1;
        }

        [data-theme="dark"] .top-nav .profile-dropdown .icon-btn:hover,
        [data-theme="dark"] .top-nav .profile-dropdown.open .icon-btn,
        [data-theme="dark"] .mobile-menu-btn:hover,
        [data-theme="dark"] .mobile-menu-btn.is-open {
            border-color: #60a5fa;
            color: #93c5fd;
            background: rgba(59, 130, 246, 0.14);
        }

        /* Unified Floating Glass Dropdown Menus (Desktop & Profile) */
        .top-nav .dropdown {
            position: relative;
        }

        .top-nav .dropdown::after {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: 100%;
            height: 12px;
        }

        .top-nav .dropdown-content {
            top: calc(100% + 10px) !important;
            left: 0;
            min-width: 264px;
            padding: 8px !important;
            border-radius: 14px !important;
            background: rgba(255, 255, 255, 0.97) !important;
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid #dbe3ee !important;
            box-shadow: 0 18px 38px -12px rgba(15, 23, 42, 0.22), 0 4px 10px rgba(15, 23, 42, 0.05) !important;
            z-index: 10001;
            transform: translateY(6px);
            transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
        }

        [data-theme="dark"] .top-nav .dropdown-content {
            background: rgba(15, 23, 42, 0.97) !important;
            border-color: #334155 !important;
            box-shadow: 0 20px 44px -12px rgba(0, 0, 0, 0.68) !important;
        }

        .top-nav .dropdown:hover .dropdown-content {
            visibility: hidden !important;
            opacity: 0 !important;
            transform: translateY(6px) !important;
            pointer-events: none;
        }

        .top-nav .dropdown.open .dropdown-content {
            visibility: visible !important;
            opacity: 1 !important;
            transform: translateY(0) !important;
            pointer-events: auto;
        }

        .top-nav .dropdown-content .dropdown-header {
            font-size: 10.5px;
            font-weight: 500;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: var(--text-muted);
            padding: 6px 10px 4px;
        }

        .top-nav .dropdown-content .dropdown-divider {
            height: 1px;
            background-color: var(--border-color);
            margin: 6px 4px;
        }

        .top-nav .dropdown-content a {
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 8px 10px !important;
            margin: 2px 0;
            border-radius: 9px;
            border-bottom: none !important;
            font-size: 13px !important;
            font-weight: 400 !important;
            line-height: 1.35;
            color: var(--text-main) !important;
            text-decoration: none !important;
            transition: background-color 0.16s ease, color 0.16s ease;
        }

        .top-nav .dropdown-content a:hover {
            background-color: rgba(37, 99, 235, 0.08) !important;
            color: var(--accent-color) !important;
            padding-left: 12px !important;
        }

        [data-theme="dark"] .top-nav .dropdown-content a:hover {
            background-color: rgba(59, 130, 246, 0.16) !important;
            color: #93c5fd !important;
        }

        .top-nav .dropdown-content a span.badge {
            font-size: 10px;
            padding: 2px 7px;
            border-radius: 6px;
            background: rgba(37, 99, 235, 0.1);
            color: var(--accent-color);
            font-weight: 500;
            white-space: nowrap;
        }

        [data-theme="dark"] .top-nav .dropdown-content a span.badge {
            background: rgba(56, 189, 248, 0.16);
            color: #7dd3fc;
        }

        /* Unified Profile Dropdown Menu (User Mode / Admin Login — No underlines, No floating text) */
        .top-nav .profile-dropdown .profile-menu {
            left: auto !important;
            right: 0 !important;
            width: 248px;
            min-width: 240px !important;
            max-width: calc(100vw - 24px);
            padding: 8px !important;
        }

        .profile-menu-item {
            display: flex !important;
            align-items: center !important;
            justify-content: flex-start !important;
            gap: 11px !important;
            padding: 9px 10px !important;
            margin: 2px 0 !important;
            border-radius: 10px !important;
            border: 1px solid transparent !important;
            border-bottom: 1px solid transparent !important;
            text-decoration: none !important;
            transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease !important;
        }

        .profile-menu-item:hover {
            padding-left: 10px !important;
            background-color: rgba(37, 99, 235, 0.08) !important;
            border-color: rgba(37, 99, 235, 0.18) !important;
        }

        .profile-menu-item.active-mode {
            background-color: rgba(37, 99, 235, 0.08) !important;
            border-color: rgba(37, 99, 235, 0.24) !important;
        }

        [data-theme="dark"] .profile-menu-item:hover,
        [data-theme="dark"] .profile-menu-item.active-mode {
            background-color: rgba(59, 130, 246, 0.16) !important;
            border-color: rgba(96, 165, 250, 0.3) !important;
        }

        .profile-item-icon {
            width: 32px;
            height: 32px;
            border-radius: 8px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            background: var(--search-bg);
            border: 1px solid var(--border-color);
            color: var(--text-muted);
        }

        .profile-menu-item.active-mode .profile-item-icon,
        .profile-menu-item:hover .profile-item-icon {
            background: rgba(37, 99, 235, 0.12);
            border-color: rgba(37, 99, 235, 0.28);
            color: var(--accent-color);
        }

        [data-theme="dark"] .profile-menu-item.active-mode .profile-item-icon,
        [data-theme="dark"] .profile-menu-item:hover .profile-item-icon {
            background: rgba(59, 130, 246, 0.22);
            border-color: rgba(96, 165, 250, 0.35);
            color: #93c5fd;
        }

        .profile-item-icon svg {
            width: 16px;
            height: 16px;
        }

        .profile-item-text {
            display: flex;
            flex-direction: column;
            gap: 1px;
            min-width: 0;
            flex: 1;
        }

        .profile-item-title {
            font-size: 13px;
            font-weight: 500;
            color: var(--text-main);
            line-height: 1.25;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
        }

        .profile-item-sub {
            font-size: 11px;
            font-weight: 400;
            color: var(--text-muted);
            line-height: 1.3;
        }

        .profile-mode-dot {
            font-size: 10px;
            font-weight: 500;
            padding: 1px 6px;
            border-radius: 999px;
            background: rgba(37, 99, 235, 0.12);
            color: var(--accent-color);
            white-space: nowrap;
        }

        [data-theme="dark"] .profile-mode-dot {
            background: rgba(59, 130, 246, 0.24);
            color: #93c5fd;
        }

        /* Mobile & Tablet Floating Glass Accordion Drawer */
        .mobile-nav-drawer {
            display: none;
            width: 100%;
            margin-top: 8px;
            background: rgba(255, 255, 255, 0.97);
            backdrop-filter: blur(16px);
            -webkit-backdrop-filter: blur(16px);
            border: 1px solid #dbe3ee;
            border-radius: 14px;
            box-shadow: 0 16px 36px -12px rgba(15, 23, 42, 0.22);
            padding: 10px;
            pointer-events: auto;
            max-height: calc(100vh - 82px);
            overflow-y: auto;
            box-sizing: border-box;
        }

        .mobile-nav-drawer.open {
            display: block;
            animation: navDrawerFade 0.18s ease;
        }

        @keyframes navDrawerFade {
            from { opacity: 0; transform: translateY(-6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        [data-theme="dark"] .mobile-nav-drawer {
            background: rgba(15, 23, 42, 0.97);
            border-color: #334155;
            box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.65);
        }

        .mobile-acc-list {
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .mobile-acc-item {
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid var(--border-color);
            background: var(--search-bg);
            transition: border-color 0.18s ease, background-color 0.18s ease;
        }

        .mobile-acc-item.is-expanded {
            border-color: rgba(37, 99, 235, 0.35);
            background: var(--card-bg);
        }

        [data-theme="dark"] .mobile-acc-item.is-expanded {
            border-color: rgba(96, 165, 250, 0.4);
            background: #1e293b;
        }

        .mobile-acc-trigger {
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 11px 14px;
            border: none;
            background: transparent;
            color: var(--text-main);
            font-family: 'Prompt', sans-serif;
            font-size: 13.5px;
            font-weight: 500;
            text-align: left;
            cursor: pointer;
            text-decoration: none !important;
            transition: background-color 0.16s ease, color 0.16s ease;
        }

        .mobile-acc-trigger.active {
            color: var(--accent-color);
            background: rgba(37, 99, 235, 0.08);
        }

        [data-theme="dark"] .mobile-acc-trigger.active {
            color: #93c5fd;
            background: rgba(59, 130, 246, 0.16);
        }

        .mobile-acc-trigger .nav-chevron {
            width: 15px;
            height: 15px;
            color: var(--text-muted);
            flex-shrink: 0;
            transition: transform 0.2s ease, color 0.2s ease;
        }

        .mobile-acc-item.is-expanded .mobile-acc-trigger .nav-chevron {
            transform: rotate(180deg);
            color: var(--accent-color);
        }

        .mobile-acc-panel {
            display: none;
            border-top: 1px solid var(--border-color);
            background: var(--card-bg);
        }

        [data-theme="dark"] .mobile-acc-panel {
            background: rgba(15, 23, 42, 0.65);
        }

        .mobile-acc-item.is-expanded .mobile-acc-panel {
            display: block;
        }

        .mobile-acc-panel-inner {
            padding: 8px;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }

        .mobile-acc-group-title {
            font-size: 10.5px;
            font-weight: 500;
            letter-spacing: 0.4px;
            color: var(--text-muted);
            padding: 6px 10px 3px;
        }

        /* Admin Login Modal (Unified Floating Glass Theme) */
        .ci3d-admin-backdrop {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 20000;
            background: rgba(15, 23, 42, 0.48);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            align-items: center;
            justify-content: center;
            padding: 16px;
            pointer-events: auto;
            box-sizing: border-box;
        }

        .ci3d-admin-backdrop.open {
            display: flex;
            animation: navDrawerFade 0.18s ease;
        }

        .ci3d-admin-modal {
            width: 100%;
            max-width: 380px;
            background: rgba(255, 255, 255, 0.98);
            border: 1px solid #dbe3ee;
            border-radius: 16px;
            box-shadow: 0 24px 54px -16px rgba(15, 23, 42, 0.32);
            padding: 22px;
            color: #0f172a;
            box-sizing: border-box;
        }

        [data-theme="dark"] .ci3d-admin-modal {
            background: rgba(30, 41, 59, 0.98);
            border-color: #334155;
            color: #f8fafc;
            box-shadow: 0 24px 54px -16px rgba(0, 0, 0, 0.72);
        }

        .ci3d-admin-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
        }

        .ci3d-admin-head-left {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .ci3d-admin-lock {
            width: 38px;
            height: 38px;
            border-radius: 10px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: rgba(37, 99, 235, 0.1);
            border: 1px solid rgba(37, 99, 235, 0.22);
            color: var(--accent-color);
            flex-shrink: 0;
        }

        [data-theme="dark"] .ci3d-admin-lock {
            background: rgba(59, 130, 246, 0.18);
            border-color: rgba(96, 165, 250, 0.32);
            color: #93c5fd;
        }

        .ci3d-admin-title {
            font-size: 15.5px;
            font-weight: 600;
            line-height: 1.25;
        }

        .ci3d-admin-sub {
            font-size: 12px;
            color: var(--text-muted);
            margin-top: 2px;
        }

        .ci3d-admin-close {
            width: 30px;
            height: 30px;
            border-radius: 8px;
            border: 1px solid var(--border-color);
            background: transparent;
            color: var(--text-muted);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            line-height: 1;
        }

        .ci3d-admin-close:hover {
            color: var(--text-main);
            background: var(--search-bg);
        }

        .ci3d-admin-field {
            position: relative;
            margin-bottom: 10px;
        }

        .ci3d-admin-input {
            width: 100%;
            height: 42px;
            padding: 0 42px 0 13px;
            border-radius: 10px;
            border: 1px solid var(--border-color);
            background: var(--search-bg);
            color: var(--text-main);
            font-family: 'Prompt', sans-serif;
            font-size: 14px;
            outline: none;
            box-sizing: border-box;
            transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }

        .ci3d-admin-input:focus {
            background: var(--card-bg);
            border-color: var(--accent-color);
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
        }

        .ci3d-admin-eye {
            position: absolute;
            right: 8px;
            top: 50%;
            transform: translateY(-50%);
            width: 28px;
            height: 28px;
            border: none;
            background: transparent;
            color: var(--text-muted);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
        }

        .ci3d-admin-eye:hover {
            color: var(--text-main);
        }

        .ci3d-admin-error {
            display: none;
            font-size: 12px;
            color: #dc2626;
            background: rgba(239, 68, 68, 0.08);
            border: 1px solid rgba(239, 68, 68, 0.24);
            border-radius: 8px;
            padding: 7px 10px;
            margin-bottom: 12px;
        }

        [data-theme="dark"] .ci3d-admin-error {
            color: #fca5a5;
            background: rgba(239, 68, 68, 0.14);
            border-color: rgba(248, 113, 113, 0.3);
        }

        .ci3d-admin-error.show {
            display: block;
        }

        .ci3d-admin-actions {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 8px;
            margin-top: 14px;
        }

        .ci3d-admin-btn {
            height: 38px;
            padding: 0 16px;
            border-radius: 9px;
            font-family: 'Prompt', sans-serif;
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            border: 1px solid transparent;
            transition: all 0.16s ease;
        }

        .ci3d-admin-btn-cancel {
            background: var(--search-bg);
            border-color: var(--border-color);
            color: var(--text-main);
        }

        .ci3d-admin-btn-cancel:hover {
            border-color: #94a3b8;
        }

        .ci3d-admin-btn-submit {
            background: linear-gradient(135deg, #2563eb, #1d4ed8);
            color: #ffffff;
            box-shadow: 0 6px 14px rgba(37, 99, 235, 0.24);
        }

        .ci3d-admin-btn-submit:hover {
            filter: brightness(1.06);
        }

        .mobile-acc-divider {
            height: 1px;
            background: var(--border-color);
            margin: 4px 6px;
        }

        .mobile-acc-sublink {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            padding: 8px 10px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 400;
            color: var(--text-main);
            transition: background-color 0.15s ease, color 0.15s ease;
        }

        .mobile-acc-sublink:hover,
        .mobile-acc-sublink:active {
            background: rgba(37, 99, 235, 0.08);
            color: var(--accent-color);
        }

        [data-theme="dark"] .mobile-acc-sublink:hover,
        [data-theme="dark"] .mobile-acc-sublink:active {
            background: rgba(59, 130, 246, 0.16);
            color: #93c5fd;
        }

        .mobile-acc-badge {
            font-size: 10px;
            font-weight: 500;
            padding: 2px 7px;
            border-radius: 6px;
            background: rgba(37, 99, 235, 0.1);
            color: var(--accent-color);
            white-space: nowrap;
        }

        [data-theme="dark"] .mobile-acc-badge {
            background: rgba(56, 189, 248, 0.16);
            color: #7dd3fc;
        }

        /* Medium Desktop / Compact Laptop (<= 1240px): Tighten spacing cleanly */
        @media (max-width: 1240px) {
            .top-nav { padding: 0 14px !important; gap: 8px; }
            .nav-brand-sep { margin: 0 10px; }
            .top-nav .nav-links { gap: 2px !important; }
            .top-nav .nav-links li > a.dropbtn,
            .top-nav .nav-links li > button.dropbtn { padding: 6px 9px !important; font-size: 12px !important; gap: 3px; }
            .top-nav .right-actions { gap: 7px !important; }
            .top-nav .search-container { width: 132px !important; }
        }

        /* Compact Laptop (<= 1080px): Hide navbar search first so all 4 top menu links stay visible */
        @media (max-width: 1080px) {
            .top-nav .search-container { display: none !important; }
            .nav-brand-sep { margin: 0 8px; }
        }

        /* Tablet & Mobile (<= 860px): Switch cleanly to Drawer Menu (zero overlap) */
        @media (max-width: 860px) {
            #navbar-placeholder { padding: 8px 10px; }
            .top-nav { padding: 0 14px !important; gap: 10px; }
            .nav-brand-sep { display: none !important; }
            .top-nav .nav-links { display: none !important; }
            .mobile-menu-btn { display: inline-flex !important; }
            .top-nav .right-actions { gap: 8px !important; }
        }

        /* Small Tablet (<= 760px): Keep search bar compact so brand & actions never crowd */
        @media (max-width: 760px) {
            .top-nav { padding: 0 12px !important; gap: 6px; }
            .top-nav .right-actions { gap: 6px !important; }
            .top-nav .search-container { width: 126px !important; }
        }

        /* Mobile Breakpoint (<= 640px) */
        @media (max-width: 640px) {
            #navbar-placeholder { padding: 6px 8px; }
            .top-nav { height: 50px !important; border-radius: 11px; padding: 0 10px !important; gap: 6px; }
            .brand.brand-c1 { gap: 6px; }
            .brand.brand-c1 .c1-main { font-size: 16px; padding-left: 8px; }
            .brand.brand-c1 .c1-origin { width: 6px; height: 6px; }
            .brand.brand-c1 .c1-rule { height: 14px; }
            .brand.brand-c1 .c1-sub { font-size: 9.5px; letter-spacing: 0.16em; }
            .top-nav .search-container { display: none !important; }
            .top-nav .right-actions { gap: 5px !important; }
            .top-nav .theme-toggle-wrapper { gap: 4px; }
            .top-nav .theme-toggle-wrapper svg { width: 13px; height: 13px; }
            .top-nav .theme-switch { width: 34px; height: 20px; }
            .top-nav .slider:before { height: 14px; width: 14px; }
            .top-nav input:checked + .slider:before { transform: translateX(14px); }
            .top-nav .lang-toggle-btn {
                height: 32px !important;
                padding: 0 7px;
                border-radius: 8px;
                gap: 3.5px;
                font-size: 10.5px;
            }
            .top-nav .lang-toggle-btn .lang-globe-icon {
                width: 13px;
                height: 13px;
            }
            .top-nav .lang-toggle-btn .lang-toggle-code {
                min-width: 16px;
            }
            .top-nav .profile-dropdown .icon-btn,
            .mobile-menu-btn { width: 32px !important; height: 32px !important; border-radius: 8px; }
            .top-nav .profile-dropdown:hover .profile-menu {
                visibility: hidden !important;
                opacity: 0 !important;
                transform: translateY(6px) !important;
            }
            .top-nav .profile-dropdown.open .profile-menu {
                visibility: visible !important;
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
        }

        @media (max-width: 360px) {
            .top-nav { padding: 0 8px !important; gap: 4px; }
            .brand.brand-c1 { gap: 5px; }
            .brand.brand-c1 .c1-main { font-size: 14.5px; padding-left: 7px; }
            .brand.brand-c1 .c1-sub { font-size: 8.5px; letter-spacing: 0.12em; }
            .top-nav .right-actions { gap: 4px !important; }
            .top-nav .lang-toggle-btn { padding: 0 6px; font-size: 10px; }
        }
    </style>

    <nav class="top-nav">
        <div class="brand-container">
            <a href="${basePath}index.html" class="brand brand-c1" title="CI-3D TOOLS หน้าหลัก">
                <span class="c1-main"><span class="c1-origin" aria-hidden="true"></span>CI3D</span>
                <span class="c1-rule" aria-hidden="true"></span>
                <span class="c1-sub">TOOLS</span>
            </a>
            <span class="nav-brand-sep" aria-hidden="true"></span>
            <ul class="nav-links">
                ${desktopNavHTML}
            </ul>
        </div>

        <div class="right-actions">
            <div class="search-container">
                <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
                <input type="text" id="searchInput" class="search-input" placeholder="ค้นหา..." onkeyup="if(typeof searchProducts === 'function') searchProducts()">
            </div>

            <div class="theme-toggle-wrapper">
                <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                <label class="theme-switch" for="themeCheckbox">
                    <input type="checkbox" id="themeCheckbox" />
                    <div class="slider round"></div>
                </label>
                <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            </div>

            <button type="button" class="lang-toggle-btn" id="navLangToggleBtn" data-lang="th" title="ภาษาปัจจุบัน: ไทย (คลิกเพื่อสลับเป็น EN)" aria-label="สลับภาษา ไทย/อังกฤษ">
                <svg class="lang-globe-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span class="lang-toggle-code" id="navLangCode">TH</span>
            </button>

            <div class="dropdown profile-dropdown" id="profileDropdown">
                <button type="button" class="icon-btn" id="profileMenuBtn" title="สลับโหมดผู้ใช้งาน / ผู้ดูแลระบบ" aria-label="สลับโหมดผู้ใช้งาน / ผู้ดูแลระบบ" aria-expanded="false">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
                    </svg>
                </button>
                <div class="dropdown-content profile-menu" id="profileMenu">
                    <div class="dropdown-header" id="profileMenuHeader">เข้าสู่ระบบ</div>
                    <a href="${basePath}index.html" class="profile-menu-item ${!isAdmin ? 'active-mode' : ''}">
                        <span class="profile-item-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                        </span>
                        <span class="profile-item-text">
                            <span class="profile-item-title">User Mode ${!isAdmin ? '<span class="profile-mode-dot">ใช้งานอยู่</span>' : ''}</span>
                            <span class="profile-item-sub">หน้าหลักและข้อมูลซอฟต์แวร์</span>
                        </span>
                    </a>
                    <a href="${basePath}admin.html" id="navAdminLoginLink" class="profile-menu-item ${isAdmin ? 'active-mode' : ''}">
                        <span class="profile-item-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                        </span>
                        <span class="profile-item-text">
                            <span class="profile-item-title">Admin Login ${isAdmin ? '<span class="profile-mode-dot">ใช้งานอยู่</span>' : ''}</span>
                            <span class="profile-item-sub">เข้าสู่ระบบจัดการข้อมูลหลังบ้าน</span>
                        </span>
                    </a>
                </div>
            </div>

            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="เปิดเมนูนำทาง" aria-expanded="false">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="4" y1="7" x2="20" y2="7"></line>
                    <line x1="4" y1="12" x2="20" y2="12"></line>
                    <line x1="4" y1="17" x2="20" y2="17"></line>
                </svg>
            </button>
        </div>
    </nav>

    <div class="mobile-nav-drawer" id="mobileNavDrawer" aria-hidden="true">
        <div class="mobile-acc-list">
            ${mobileAccordionHTML}
        </div>
    </div>

    <div class="ci3d-admin-backdrop" id="ci3dAdminModal" role="dialog" aria-modal="true" aria-labelledby="ci3dAdminModalTitle" aria-hidden="true">
        <div class="ci3d-admin-modal">
            <div class="ci3d-admin-head">
                <div class="ci3d-admin-head-left">
                    <span class="ci3d-admin-lock" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                    </span>
                    <div>
                        <div class="ci3d-admin-title" id="ci3dAdminModalTitle">เข้าสู่ระบบ Admin</div>
                        <div class="ci3d-admin-sub">กรุณากรอกรหัสผ่านผู้ดูแลระบบ</div>
                    </div>
                </div>
                <button type="button" class="ci3d-admin-close" id="ci3dAdminCloseBtn" aria-label="ปิดหน้าต่าง">&times;</button>
            </div>
            <form id="ci3dAdminForm" autocomplete="off">
                <div class="ci3d-admin-field">
                    <input type="password" id="ci3dAdminPassInput" class="ci3d-admin-input" placeholder="กรอกรหัสผ่าน..." autocomplete="current-password" required />
                    <button type="button" class="ci3d-admin-eye" id="ci3dAdminEyeBtn" title="แสดง/ซ่อนรหัสผ่าน" aria-label="แสดงหรือซ่อนรหัสผ่าน">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                </div>
                <div class="ci3d-admin-error" id="ci3dAdminError">รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง</div>
                <div class="ci3d-admin-actions">
                    <button type="button" class="ci3d-admin-btn ci3d-admin-btn-cancel" id="ci3dAdminCancelBtn">ยกเลิก</button>
                    <button type="submit" class="ci3d-admin-btn ci3d-admin-btn-submit">เข้าสู่ระบบ</button>
                </div>
            </form>
        </div>
    </div>
    `;

    document.getElementById('navbar-placeholder').innerHTML = navbarHTML;

    // Ensure shared dimmed backdrop lives directly under body (below #navbar-placeholder z-index: 9999)
    let navBackdrop = document.getElementById('ci3dNavBackdrop');
    if (!navBackdrop) {
        navBackdrop = document.createElement('div');
        navBackdrop.id = 'ci3dNavBackdrop';
        navBackdrop.className = 'ci3d-nav-backdrop';
        navBackdrop.setAttribute('aria-hidden', 'true');
        document.body.appendChild(navBackdrop);
    }

    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    const profileDropdown = document.getElementById('profileDropdown');
    const profileBtn = document.getElementById('profileMenuBtn');
    const navDropdowns = Array.from(document.querySelectorAll('.top-nav .nav-links li.nav-dropdown'));

    function syncNavBackdrop() {
        if (!navBackdrop) return;
        const anyNavOpen = navDropdowns.some(li => li.classList.contains('open'));
        const profileOpen = Boolean(profileDropdown && profileDropdown.classList.contains('open'));
        const drawerOpen = Boolean(mobileDrawer && mobileDrawer.classList.contains('open'));
        const shouldShow = anyNavOpen || profileOpen || drawerOpen;
        navBackdrop.classList.toggle('open', shouldShow);
        navBackdrop.setAttribute('aria-hidden', String(!shouldShow));
    }

    function closeNavDropdowns(exceptLi) {
        navDropdowns.forEach(li => {
            if (exceptLi && li === exceptLi) return;
            li.classList.remove('open');
            const btn = li.querySelector('button.dropbtn');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }

    function closeMobileDrawer() {
        if (!mobileDrawer || !mobileBtn) return;
        mobileDrawer.classList.remove('open');
        mobileBtn.classList.remove('is-open');
        mobileBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
    }

    function closeProfileMenu() {
        if (!profileDropdown || !profileBtn) return;
        profileDropdown.classList.remove('open');
        profileBtn.setAttribute('aria-expanded', 'false');
    }

    function closeAllNavMenus() {
        closeNavDropdowns();
        closeMobileDrawer();
        closeProfileMenu();
        syncNavBackdrop();
    }

    window.closeAllNavMenus = closeAllNavMenus;

    navBackdrop.addEventListener('click', () => {
        closeAllNavMenus();
    });

    // Click/Tap Toggle for Top Navbar Dropdowns (no direct navigation on parent header)
    navDropdowns.forEach(li => {
        const trigger = li.querySelector('button.dropbtn');
        if (!trigger) return;
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (typeof window.closeUpdatesPopover === 'function') window.closeUpdatesPopover();
            closeProfileMenu();
            closeMobileDrawer();
            const willOpen = !li.classList.contains('open');
            closeNavDropdowns(li);
            li.classList.toggle('open', willOpen);
            trigger.setAttribute('aria-expanded', String(willOpen));
            syncNavBackdrop();
        });
    });

    // Mobile & Tablet Drawer Toggle
    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (typeof window.closeUpdatesPopover === 'function') window.closeUpdatesPopover();
            closeNavDropdowns();
            closeProfileMenu();
            const isOpen = mobileDrawer.classList.toggle('open');
            mobileBtn.classList.toggle('is-open', isOpen);
            mobileBtn.setAttribute('aria-expanded', String(isOpen));
            mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
            syncNavBackdrop();
        });

        // Accordion Dropdown Toggle inside Mobile Drawer
        mobileDrawer.querySelectorAll('button.mobile-acc-trigger').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const item = btn.closest('.mobile-acc-item');
                const panel = item ? item.querySelector('.mobile-acc-panel') : null;
                if (!item || !panel) return;
                const willExpand = !item.classList.contains('is-expanded');

                mobileDrawer.querySelectorAll('.mobile-acc-item.is-expanded').forEach(other => {
                    if (other !== item) {
                        other.classList.remove('is-expanded');
                        const ob = other.querySelector('button.mobile-acc-trigger');
                        const op = other.querySelector('.mobile-acc-panel');
                        if (ob) ob.setAttribute('aria-expanded', 'false');
                        if (op) op.setAttribute('aria-hidden', 'true');
                    }
                });

                item.classList.toggle('is-expanded', willExpand);
                btn.setAttribute('aria-expanded', String(willExpand));
                panel.setAttribute('aria-hidden', String(!willExpand));
            });
        });
    }

    // Profile Dropdown Click/Tap Toggle (Mobile + Desktop)
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (typeof window.closeUpdatesPopover === 'function') window.closeUpdatesPopover();
            closeNavDropdowns();
            closeMobileDrawer();
            const isOpen = profileDropdown.classList.toggle('open');
            profileBtn.setAttribute('aria-expanded', String(isOpen));
            syncNavBackdrop();
        });
    }

    // Admin Password Modal Auth (shared session token with admin.html)
    const ADMIN_AUTH_KEY = 'ci3d_admin_auth_v1';
    const ADMIN_SHA256 = '221c3e40d5ef4b71b25f96d8fb2954269dbea4ce9cb008bae60ff462e7ca53c4';
    const ADMIN_FNV = '4ac59407';

    async function verifyAdminPass(raw) {
        const salted = 'ci3d-admin-v1:' + String(raw || '').trim();
        if (window.crypto && window.crypto.subtle) {
            try {
                const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(salted));
                const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
                return hex === ADMIN_SHA256;
            } catch (e) {}
        }
        let h = 2166136261;
        const bytes = new TextEncoder().encode(salted);
        for (let i = 0; i < bytes.length; i++) {
            h = Math.imul(h ^ bytes[i], 16777619) >>> 0;
        }
        return h.toString(16).padStart(8, '0') === ADMIN_FNV;
    }

    const adminLink = document.getElementById('navAdminLoginLink');
    const adminModal = document.getElementById('ci3dAdminModal');
    const adminForm = document.getElementById('ci3dAdminForm');
    const adminInput = document.getElementById('ci3dAdminPassInput');
    const adminError = document.getElementById('ci3dAdminError');
    const adminCloseBtn = document.getElementById('ci3dAdminCloseBtn');
    const adminCancelBtn = document.getElementById('ci3dAdminCancelBtn');
    const adminEyeBtn = document.getElementById('ci3dAdminEyeBtn');

    function openAdminModal() {
        if (!adminModal) return;
        closeAllNavMenus();
        if (adminError) adminError.classList.remove('show');
        if (adminInput) {
            adminInput.value = '';
            adminInput.type = 'password';
        }
        adminModal.classList.add('open');
        adminModal.setAttribute('aria-hidden', 'false');
        setTimeout(() => { if (adminInput) adminInput.focus(); }, 60);
    }

    function closeAdminModal() {
        if (!adminModal) return;
        adminModal.classList.remove('open');
        adminModal.setAttribute('aria-hidden', 'true');
        if (adminError) adminError.classList.remove('show');
        if (adminInput) adminInput.value = '';
    }

    if (adminLink) {
        adminLink.addEventListener('click', (e) => {
            if (sessionStorage.getItem(ADMIN_AUTH_KEY) === ADMIN_SHA256) return;
            e.preventDefault();
            openAdminModal();
        });
    }

    if (adminCloseBtn) adminCloseBtn.addEventListener('click', closeAdminModal);
    if (adminCancelBtn) adminCancelBtn.addEventListener('click', closeAdminModal);
    if (adminModal) {
        adminModal.addEventListener('click', (e) => {
            if (e.target === adminModal) closeAdminModal();
        });
    }
    if (adminEyeBtn && adminInput) {
        adminEyeBtn.addEventListener('click', () => {
            adminInput.type = adminInput.type === 'password' ? 'text' : 'password';
            adminInput.focus();
        });
    }
    const ADMIN_TEAM_SESSION_KEY = 'ci3d_admin_team_session_v1';
    const DEFAULT_TEAM_PROXY_URL = 'https://ci3d-gemini-proxy.applicadaec3dteam.workers.dev';

    async function mintTeamAdminSession(rawPassword) {
        try {
            const proxyUrl = String(
                window.CI3DAi?.config?.()?.customEndpoint ||
                window.CI3D_ADMIN_OVERRIDES?.appAiConfig?.proxyUrl ||
                DEFAULT_TEAM_PROXY_URL
            ).trim().replace(/\/+$/, '');
            if (!proxyUrl) return;
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 5000);
            try {
                const res = await fetch(`${proxyUrl}/admin/auth`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ password: String(rawPassword || '').trim() }),
                    signal: ctrl.signal,
                    cache: 'no-store'
                });
                const data = await res.json().catch(() => null);
                if (res.ok && data?.ok && data?.token) {
                    sessionStorage.setItem(ADMIN_TEAM_SESSION_KEY, JSON.stringify({
                        token: data.token,
                        expiresAt: data.expiresAt || (Date.now() + 12 * 60 * 60 * 1000),
                        publishConfigured: Boolean(data.publishConfigured),
                        repo: data.repo || 'ci-3dteam/CI-Site-tool',
                        branch: data.branch || 'main'
                    }));
                }
            } finally {
                clearTimeout(timer);
            }
        } catch {}
    }

    if (adminForm && adminInput) {
        adminForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const submitBtn = adminForm.querySelector('button[type="submit"]');
            const rawPass = adminInput.value;
            const ok = await verifyAdminPass(rawPass);
            if (ok) {
                if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'กำลังเข้าสู่ระบบ...'; }
                sessionStorage.setItem(ADMIN_AUTH_KEY, ADMIN_SHA256);
                await mintTeamAdminSession(rawPass);
                if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'เข้าสู่ระบบ'; }
                closeAdminModal();
                window.location.href = `${basePath}admin.html`;
            } else {
                if (adminError) adminError.classList.add('show');
                adminInput.select();
            }
        });
    }

    // Close open menus on outside click or Escape
    document.addEventListener('click', (e) => {
        let changed = false;
        if (navDropdowns.some(li => li.classList.contains('open') && !li.contains(e.target))) {
            closeNavDropdowns();
            changed = true;
        }
        if (mobileDrawer && mobileDrawer.classList.contains('open') && !mobileDrawer.contains(e.target) && !mobileBtn.contains(e.target)) {
            closeMobileDrawer();
            changed = true;
        }
        if (profileDropdown && profileDropdown.classList.contains('open') && !profileDropdown.contains(e.target)) {
            closeProfileMenu();
            changed = true;
        }
        if (changed) syncNavBackdrop();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllNavMenus();
            closeAdminModal();
        }
    });

    // Ctrl+K / Cmd+K shortcut to focus search
    if (!window.__ci3dSearchShortcutBound) {
        window.__ci3dSearchShortcutBound = true;
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                const inp = document.getElementById('searchInput');
                if (inp) {
                    e.preventDefault();
                    inp.focus();
                    inp.select();
                }
            }
        });
    }

    // Dark Mode System
    const themeCheckbox = document.getElementById('themeCheckbox');
    if (localStorage.getItem('theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeCheckbox.checked = true;
    }
    themeCheckbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        }
    });

    // Compact Language Toggle System (TH <-> EN)
    const langToggleBtn = document.getElementById('navLangToggleBtn');
    const langCodeEl = document.getElementById('navLangCode');

    function normalizeNavLang(val) {
        return String(val || '').toLowerCase() === 'en' ? 'en' : 'th';
    }

    function readInitialNavLang() {
        try {
            return normalizeNavLang(
                localStorage.getItem('ci3d_lang') ||
                localStorage.getItem('ci3d_archicad_lang') ||
                'th'
            );
        } catch (err) {
            return 'th';
        }
    }

    let currentNavLang = readInitialNavLang();

    function applyNavbarLangUI(lang) {
        const normalized = normalizeNavLang(lang);
        currentNavLang = normalized;
        if (langCodeEl) {
            langCodeEl.textContent = normalized.toUpperCase();
        }
        if (langToggleBtn) {
            langToggleBtn.setAttribute('data-lang', normalized);
            langToggleBtn.setAttribute(
                'title',
                normalized === 'th'
                    ? 'ภาษาปัจจุบัน: ไทย (คลิกเพื่อสลับเป็น EN)'
                    : 'Current language: English (Click to switch to TH)'
            );
            langToggleBtn.setAttribute(
                'aria-label',
                normalized === 'th' ? 'Switch language to English' : 'เปลี่ยนภาษาเป็นภาษาไทย'
            );
        }
        const navSearchInput = document.getElementById('searchInput');
        if (navSearchInput) {
            navSearchInput.placeholder = normalized === 'en' ? 'Search...' : 'ค้นหา...';
        }
        const profileHeader = document.getElementById('profileMenuHeader');
        if (profileHeader) {
            profileHeader.textContent = normalized === 'en' ? 'Sign In' : 'เข้าสู่ระบบ';
        }
    }

    window.syncNavbarLanguage = function(lang) {
        applyNavbarLangUI(lang);
    };

    applyNavbarLangUI(currentNavLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const next = currentNavLang === 'th' ? 'en' : 'th';
            try {
                localStorage.setItem('ci3d_lang', next);
                localStorage.setItem('ci3d_archicad_lang', next);
            } catch (err) {}
            applyNavbarLangUI(next);
            if (typeof window.setLanguage === 'function') {
                try {
                    window.setLanguage(next);
                } catch (err) {}
            }
            window.dispatchEvent(new CustomEvent('ci3d:langchange', { detail: { lang: next } }));
        });
    }

    if (!window.__ci3dLangChangeListenerBound) {
        window.__ci3dLangChangeListenerBound = true;
        window.addEventListener('ci3d:langchange', (e) => {
            if (e && e.detail && e.detail.lang && typeof window.syncNavbarLanguage === 'function') {
                window.syncNavbarLanguage(e.detail.lang);
            }
        });
    }

    // Auto-load Floating Gemini Chat Drawer Widget across public pages
    if (!document.getElementById('ci3d-ai-chat-widget-loader')) {
        const wScript = document.createElement('script');
        wScript.id = 'ci3d-ai-chat-widget-loader';
        wScript.src = basePath + 'app-ai-chat-widget.js?v=20261214_v18';
        wScript.defer = true;
        document.body.appendChild(wScript);
    }
}