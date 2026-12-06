function renderNavbar(basePath) {
    if (!document.getElementById('ci3d-brand-fonts')) {
        const fontLink = document.createElement('link');
        fontLink.id = 'ci3d-brand-fonts';
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;600&family=Space+Grotesk:wght@700&display=swap';
        document.head.appendChild(fontLink);
    }

    const curPath = (window.location.pathname || '').toLowerCase();
    const isLearn = curPath.includes('learn.html');
    const isCommunity = curPath.includes('community.html');
    const isAbout = curPath.includes('about.html');
    const isProducts = !isLearn && !isCommunity && !isAbout && !curPath.includes('admin.html');

    const navbarHTML = `
    <style>
        /* Option 1: Full-Width Floating Glass Capsule Navbar (Small Side Margin) */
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
            background: rgba(30, 41, 59, 0.9) !important;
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

        /* Option 1: Architectural Swiss Wordmark (CI3D | TOOLS) */
        .brand.brand-c1 {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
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
            font-weight: 600;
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

        .top-nav .nav-links li > a.dropbtn {
            padding: 7px 13px !important;
            border-radius: 9px;
            font-size: 13px !important;
            font-weight: 500;
            color: #475569;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            white-space: nowrap;
            transition: background-color 0.18s ease, color 0.18s ease;
        }

        .top-nav .nav-links li > a.dropbtn::after {
            display: none !important;
        }

        .top-nav .nav-links li > a.dropbtn:hover {
            background-color: rgba(15, 23, 42, 0.05);
            color: #0f172a;
        }

        .top-nav .nav-links li > a.dropbtn.active {
            background-color: rgba(37, 99, 235, 0.09);
            color: #1d4ed8;
            font-weight: 600;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn {
            color: #cbd5e1;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn:hover {
            background-color: rgba(255, 255, 255, 0.07);
            color: #ffffff;
        }

        [data-theme="dark"] .top-nav .nav-links li > a.dropbtn.active {
            background-color: rgba(59, 130, 246, 0.22);
            color: #93c5fd;
        }

        /* Right Actions: Capsule Search + Original Theme Toggle + Profile + Mobile Menu */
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

        .search-kbd {
            font-family: 'IBM Plex Mono', monospace;
            font-size: 9.5px;
            font-weight: 500;
            color: #64748b;
            background: #ffffff;
            border: 1px solid #cbd5e1;
            border-radius: 5px;
            padding: 1px 5px;
            white-space: nowrap;
            flex-shrink: 0;
            pointer-events: none;
        }

        [data-theme="dark"] .search-kbd {
            background: #1e293b;
            border-color: #475569;
            color: #94a3b8;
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
        [data-theme="dark"] .mobile-menu-btn:hover,
        [data-theme="dark"] .mobile-menu-btn.is-open {
            border-color: #60a5fa;
            color: #93c5fd;
            background: rgba(59, 130, 246, 0.14);
        }

        /* Dropdown enhancements */
        .top-nav .dropdown-content {
            top: calc(100% + 10px);
            min-width: 260px;
            padding: 8px 0;
            border-radius: 14px;
            z-index: 10001;
        }

        .top-nav .dropdown::after {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: 100%;
            height: 12px;
        }

        .dropdown-content .dropdown-header {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: var(--accent-color);
            padding: 8px 18px 4px;
            opacity: 0.85;
        }

        .dropdown-content .dropdown-divider {
            height: 1px;
            background-color: var(--border-color);
            margin: 6px 0;
        }

        .dropdown-content a {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 9px 18px !important;
            font-size: 13px !important;
            line-height: 1.4;
            transition: all 0.2s ease;
        }

        .dropdown-content a span.badge {
            font-size: 10px;
            padding: 2px 6px;
            border-radius: 6px;
            background: rgba(37, 99, 235, 0.1);
            color: var(--accent-color);
            font-weight: 500;
            white-space: nowrap;
        }

        [data-theme="dark"] .dropdown-content a span.badge {
            background: rgba(56, 189, 248, 0.15);
            color: #38bdf8;
        }

        .dropdown-content a:hover {
            background-color: rgba(37, 99, 235, 0.08);
            color: var(--accent-color) !important;
            padding-left: 22px !important;
        }

        [data-theme="dark"] .dropdown-content a:hover {
            background-color: rgba(255, 255, 255, 0.06);
        }

        /* Mobile & Tablet Floating Drawer Panel */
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
            padding: 12px;
            pointer-events: auto;
            max-height: calc(100vh - 84px);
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
            background: rgba(15, 23, 42, 0.96);
            border-color: #334155;
            box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.65);
        }

        .mobile-drawer-links {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 6px;
            margin-bottom: 10px;
        }

        .mobile-drawer-link {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 9px 12px;
            border-radius: 9px;
            font-size: 13px;
            font-weight: 500;
            color: var(--text-main);
            text-decoration: none;
            background: var(--search-bg);
            border: 1px solid var(--border-color);
            transition: all 0.15s ease;
        }

        .mobile-drawer-link.active {
            background: rgba(37, 99, 235, 0.1);
            border-color: rgba(37, 99, 235, 0.35);
            color: var(--accent-color);
            font-weight: 600;
        }

        .mobile-drawer-sec-title {
            font-size: 11px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            color: var(--text-muted);
            margin: 6px 2px 6px;
        }

        .mobile-product-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
        }

        .mobile-product-chip {
            padding: 5px 10px;
            border-radius: 8px;
            font-size: 12px;
            font-weight: 500;
            color: var(--text-main);
            text-decoration: none;
            background: var(--card-bg);
            border: 1px solid var(--border-color);
        }

        .mobile-product-chip:hover {
            border-color: var(--accent-color);
            color: var(--accent-color);
        }

        /* Tablet Breakpoint (<= 1060px) */
        @media (max-width: 1120px) {
            .nav-brand-sep { margin: 0 12px; }
            .top-nav .nav-links li > a.dropbtn { padding: 6px 9px !important; font-size: 12px !important; }
            .search-kbd { display: none; }
            .top-nav .search-container { width: 145px !important; }
        }

        /* Tablet Portrait & Narrow Windows (<= 940px): Switch to Drawer Menu cleanly */
        @media (max-width: 940px) {
            #navbar-placeholder { padding: 8px 10px; }
            .top-nav { padding: 0 14px !important; }
            .nav-brand-sep { display: none; }
            .top-nav .nav-links { display: none !important; }
            .mobile-menu-btn { display: inline-flex; }
            .top-nav .search-container { width: 170px !important; }
        }

        /* Mobile Breakpoint (<= 640px) */
        @media (max-width: 640px) {
            #navbar-placeholder { padding: 6px 8px; }
            .top-nav { height: 50px !important; border-radius: 11px; padding: 0 12px !important; gap: 8px; }
            .brand.brand-c1 { gap: 7px; }
            .brand.brand-c1 .c1-main { font-size: 16.5px; padding-left: 8px; }
            .brand.brand-c1 .c1-origin { width: 6px; height: 6px; }
            .brand.brand-c1 .c1-rule { height: 14px; }
            .brand.brand-c1 .c1-sub { font-size: 9.5px; letter-spacing: 0.18em; }
            .top-nav .search-container { display: none !important; }
            .top-nav .right-actions { gap: 7px !important; }
            .top-nav .theme-toggle-wrapper { gap: 5px; }
            .top-nav .theme-toggle-wrapper svg { width: 14px; height: 14px; }
            .top-nav .theme-switch { width: 38px; height: 21px; }
            .top-nav .slider:before { height: 15px; width: 15px; }
            .top-nav input:checked + .slider:before { transform: translateX(17px); }
            .top-nav .profile-dropdown .icon-btn,
            .mobile-menu-btn { width: 32px; height: 32px; border-radius: 8px; }
            .mobile-drawer-links { grid-template-columns: 1fr; }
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
                <li class="dropdown">
                    <a href="${basePath}index.html" class="dropbtn ${isProducts ? 'active' : ''}">PRODUCTS <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 1px;"><path d="M6 9l6 6 6-6" /></svg></a>
                    <div class="dropdown-content">
                        <div class="dropdown-header">BIM &amp; งานออกแบบสถาปัตย์</div>
                        <a href="${basePath}products/archicad.html">ARCHICAD <span class="badge">BIM</span></a>
                        <a href="${basePath}products/solibri.html">SOLIBRI <span class="badge">Checking</span></a>
                        <a href="${basePath}products/render.html">RENDER <span class="badge">3D &amp; VR</span></a>
                        <div class="dropdown-divider"></div>
                        <div class="dropdown-header">วิศวกรรม &amp; บริหารโครงการ</div>
                        <a href="${basePath}products/prota.html">PROTA Structure</a>
                        <a href="${basePath}products/idea-statica.html">IDEA STATICA</a>
                        <a href="${basePath}products/primavera-p6.html">PRIMAVERA P6</a>
                        <a href="${basePath}products/site-around.html">SITE AROUND</a>
                        <div class="dropdown-divider"></div>
                        <div class="dropdown-header">CAD &amp; เอกสารตรวจแบบ</div>
                        <a href="${basePath}products/gstarcad.html">GSTARCAD <span class="badge">2D/3D</span></a>
                        <a href="${basePath}products/bluebeam.html">BLUEBEAM</a>
                        <a href="${basePath}products/foxit-tools.html">FOXIT TOOLS</a>
                    </div>
                </li>
                <li class="dropdown">
                    <a href="${basePath}learn.html" class="dropbtn ${isLearn ? 'active' : ''}">LEARN &amp; TRAINING <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 1px;"><path d="M6 9l6 6 6-6" /></svg></a>
                    <div class="dropdown-content">
                        <div class="dropdown-header">ศูนย์อบรม &amp; คลังความรู้</div>
                        <a href="${basePath}learn.html#applicad-training">
                            <span>ศูนย์อบรม AppliCAD AEC</span>
                            <span class="badge">Seminar</span>
                        </a>
                        <a href="${basePath}learn.html#bim-karnchang-channel">
                            <span>วิดีโอสอน BIM การช่าง</span>
                            <span class="badge">YouTube</span>
                        </a>
                        <a href="${basePath}learn.html#online-courses">
                            <span>คอร์สเรียนออนไลน์ e-Learning</span>
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="${basePath}learn.html#certifications">
                            <span>การสอบวัดระดับ &amp; ใบรับรอง</span>
                            <span class="badge">Cert</span>
                        </a>
                    </div>
                </li>
                <li class="dropdown">
                    <a href="${basePath}community.html" class="dropbtn ${isCommunity ? 'active' : ''}">COMMUNITY <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 1px;"><path d="M6 9l6 6 6-6" /></svg></a>
                    <div class="dropdown-content">
                        <div class="dropdown-header">สังคม &amp; คอมมูนิตี้งานช่าง</div>
                        <a href="${basePath}community.html#bim-karnchang-group">
                            <span>กลุ่ม Facebook BIM การช่าง</span>
                            <span class="badge">Active</span>
                        </a>
                        <a href="${basePath}community.html#applicad-community">
                            <span>AppliCAD AEC Community</span>
                        </a>
                        <a href="${basePath}community.html#qna-forum">
                            <span>เว็บบอร์ดถาม-ตอบ CI-3D</span>
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="${basePath}community.html#bim-tips">
                            <span>BIM Tips &amp; เทมเพลตแจกฟรี</span>
                            <span class="badge">Free</span>
                        </a>
                    </div>
                </li>
                <li class="dropdown">
                    <a href="${basePath}about.html" class="dropbtn ${isAbout ? 'active' : ''}">ABOUT US <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left: 1px;"><path d="M6 9l6 6 6-6" /></svg></a>
                    <div class="dropdown-content">
                        <div class="dropdown-header">ข้อมูลองค์กร &amp; ติดต่อ</div>
                        <a href="${basePath}about.html#company">
                            <span>เกี่ยวกับ AppliCAD &amp; CI-3D</span>
                        </a>
                        <a href="${basePath}about.html#consulting">
                            <span>บริการที่ปรึกษา BIM Consulting</span>
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="${basePath}about.html#contact">
                            <span>ติดต่อเรา &amp; ศูนย์บริการลูกค้า</span>
                            <span class="badge">Contact</span>
                        </a>
                    </div>
                </li>
            </ul>
        </div>

        <div class="right-actions">
            <div class="search-container">
                <svg class="search-icon" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" /></svg>
                <input type="text" id="searchInput" class="search-input" placeholder="ค้นหา..." onkeyup="if(typeof searchProducts === 'function') searchProducts()">
                <span class="search-kbd" aria-hidden="true">Ctrl K</span>
            </div>

            <div class="theme-toggle-wrapper">
                <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                <label class="theme-switch" for="themeCheckbox">
                    <input type="checkbox" id="themeCheckbox" />
                    <div class="slider round"></div>
                </label>
                <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            </div>

            <div class="dropdown profile-dropdown">
                <button class="icon-btn" title="สลับโหมดผู้ใช้งาน / ผู้ดูแลระบบ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
                    </svg>
                </button>
                <div class="dropdown-content profile-menu">
                    <a href="${basePath}index.html">User Mode (หน้าหลัก)</a>
                    <a href="${basePath}admin.html">Admin Mode (จัดการข้อมูล)</a>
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
        <div class="mobile-drawer-links">
            <a href="${basePath}index.html" class="mobile-drawer-link ${isProducts ? 'active' : ''}"><span>PRODUCTS</span><span>›</span></a>
            <a href="${basePath}learn.html" class="mobile-drawer-link ${isLearn ? 'active' : ''}"><span>LEARN &amp; TRAINING</span><span>›</span></a>
            <a href="${basePath}community.html" class="mobile-drawer-link ${isCommunity ? 'active' : ''}"><span>COMMUNITY</span><span>›</span></a>
            <a href="${basePath}about.html" class="mobile-drawer-link ${isAbout ? 'active' : ''}"><span>ABOUT US</span><span>›</span></a>
        </div>
        <div class="mobile-drawer-sec-title">ซอฟต์แวร์ทั้งหมด (PRODUCTS)</div>
        <div class="mobile-product-chips">
            <a href="${basePath}products/archicad.html" class="mobile-product-chip">Archicad</a>
            <a href="${basePath}products/solibri.html" class="mobile-product-chip">Solibri</a>
            <a href="${basePath}products/prota.html" class="mobile-product-chip">Prota</a>
            <a href="${basePath}products/primavera-p6.html" class="mobile-product-chip">Primavera P6</a>
            <a href="${basePath}products/render.html" class="mobile-product-chip">Render</a>
            <a href="${basePath}products/gstarcad.html" class="mobile-product-chip">GstarCAD</a>
            <a href="${basePath}products/idea-statica.html" class="mobile-product-chip">IDEA StatiCa</a>
            <a href="${basePath}products/site-around.html" class="mobile-product-chip">Site Around</a>
            <a href="${basePath}products/bluebeam.html" class="mobile-product-chip">Bluebeam</a>
            <a href="${basePath}products/foxit-tools.html" class="mobile-product-chip">Foxit Tools</a>
        </div>
    </div>
    `;

    document.getElementById('navbar-placeholder').innerHTML = navbarHTML;

    // Mobile & Tablet Drawer Toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    if (mobileBtn && mobileDrawer) {
        mobileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileDrawer.classList.toggle('open');
            mobileBtn.classList.toggle('is-open', isOpen);
            mobileBtn.setAttribute('aria-expanded', String(isOpen));
            mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        });
        document.addEventListener('click', (e) => {
            if (mobileDrawer.classList.contains('open') && !mobileDrawer.contains(e.target) && !mobileBtn.contains(e.target)) {
                mobileDrawer.classList.remove('open');
                mobileBtn.classList.remove('is-open');
                mobileBtn.setAttribute('aria-expanded', 'false');
                mobileDrawer.setAttribute('aria-hidden', 'true');
            }
        });
    }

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
}
