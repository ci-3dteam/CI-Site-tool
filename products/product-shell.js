/* =====================================================================
   CI-3D TOOLS — Shared Product Page Engine (Approved Archicad Standard)
   Supports: Details + N-column Comparison Table + Liquid Glass Sales Popup
   + Row-Card Downloads/Trial/Docs/Sales + FAQ + Outlook TH Sarabun New 15pt Email
   ===================================================================== */
(function () {
    'use strict';

    const CFG = window.PRODUCT_CONFIG;
    if (!CFG) {
        console.error('PRODUCT_CONFIG is missing.');
        return;
    }

    const COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
    const MAIL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>';
    const SPARK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
    const CHEVRON_DOWN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

    // Unified crisp rounded-square SVG app logos rendered inside the exact same white .icon-frame.img-frame as Archicad
    const LOGO_SVGS = {
        pdf: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#DC2626"/><path d="M24 2v8a2 2 0 0 0 2 2h12" fill="rgba(255,255,255,0.22)"/><path d="M13 15.5c2.2 0 3.4-2.8 4.6-2.8 1.4 0 .6 4.8-2.2 7.8 3.6-1.4 8.5-2.2 10.6-.6 1.5 1.1.4 3.1-1.9 2.6-2.7-.6-5.7-3.4-7.2-5.9-1.1 2.9-2.8 6-4.5 6.8-1.4.7-2.4-.5-1.5-1.9.8-1.2 2.4-2.2 4.1-2.9" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1.6" stroke-linecap="round"/><text x="20" y="25.5" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="11.5" font-weight="800" letter-spacing="0.4">PDF</text></svg>',
        word: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#2B579A"/><rect x="22" y="10" width="11" height="2.6" rx="1.3" fill="rgba(255,255,255,0.34)"/><rect x="22" y="16" width="11" height="2.6" rx="1.3" fill="rgba(255,255,255,0.34)"/><rect x="22" y="22" width="11" height="2.6" rx="1.3" fill="rgba(255,255,255,0.34)"/><rect x="22" y="28" width="8" height="2.6" rx="1.3" fill="rgba(255,255,255,0.34)"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#1E4079"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14" font-weight="800">W</text></svg>',
        excel: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#1D6F42"/><rect x="22" y="10" width="11" height="5" rx="1.4" fill="rgba(255,255,255,0.28)"/><rect x="22" y="17.5" width="11" height="5" rx="1.4" fill="rgba(255,255,255,0.28)"/><rect x="22" y="25" width="11" height="5" rx="1.4" fill="rgba(255,255,255,0.28)"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#14532D"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14.5" font-weight="800">X</text></svg>',
        ppt: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#D24726"/><circle cx="27" cy="20" r="8" fill="rgba(255,255,255,0.24)"/><path d="M27 20V12a8 8 0 0 1 8 8h-8z" fill="rgba(255,255,255,0.45)"/><rect x="5" y="9" width="19" height="22" rx="4.5" fill="#A93319"/><text x="14.5" y="25" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="14.5" font-weight="800">P</text></svg>',
        cm: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#334155"/><circle cx="20" cy="14" r="4" fill="none" stroke="rgba(255,255,255,0.38)" stroke-width="2"/><text x="20" y="26.5" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="12.5" font-weight="800" letter-spacing="0.3">CM</text></svg>',
        web: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="13.5" fill="#EFF6FF"/><circle cx="20" cy="20" r="13.5" fill="none" stroke="#2563EB" stroke-width="2.2"/><ellipse cx="20" cy="20" rx="6.2" ry="13.5" fill="none" stroke="#2563EB" stroke-width="1.9"/><path d="M7.4 15.2Q20 18.4 32.6 15.2" fill="none" stroke="#3B82F6" stroke-width="1.9" stroke-linecap="round"/><path d="M7.4 24.8Q20 21.6 32.6 24.8" fill="none" stroke="#3B82F6" stroke-width="1.9" stroke-linecap="round"/></svg>',
        folder: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 11.5A3.5 3.5 0 0 1 9 8h6.4a3 3 0 0 1 2.2 1l1.7 1.8H31a3.5 3.5 0 0 1 3.5 3.5v13.2A3.5 3.5 0 0 1 31 31H9a3.5 3.5 0 0 1-3.5-3.5v-16z" fill="#E59819"/><rect x="5.5" y="14.2" width="29" height="16.8" rx="3.5" fill="#FBBF24"/><line x1="8.5" y1="15.1" x2="31.5" y2="15.1" stroke="#FEF3C7" stroke-width="1" stroke-linecap="round" opacity="0.8"/></svg>',
        video: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#EF4444"/><polygon points="16.5,13 28,20 16.5,27" fill="#FFFFFF"/></svg>',
        key: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#2563EB"/><circle cx="15.5" cy="20" r="5" fill="none" stroke="#FFFFFF" stroke-width="2.4"/><path d="M20.5 20H30M26.5 20v4M29.5 20v3" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></svg>',
        id: '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="#0284C7"/><circle cx="20" cy="15.5" r="4.2" fill="#FFFFFF"/><path d="M12 28c1.2-4.2 4.3-6 8-6s6.8 1.8 8 6" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/></svg>'
    };

    const BADGE_BG_MAP = {
        'icon-blue': '#2563EB',
        'icon-green': '#0D9488',
        'icon-orange': '#D97706',
        'icon-red': '#DC2626',
        'icon-purple': '#6366F1',
        'icon-dark': '#334155'
    };

    function buildBadgeSvg(label, colorKey) {
        const bg = BADGE_BG_MAP[colorKey] || (String(colorKey || '').startsWith('#') ? colorKey : '#2563EB');
        const txt = String(label || 'APP').slice(0, 4).toUpperCase();
        const fs = txt.length >= 4 ? 9.5 : (txt.length === 3 ? 11 : 13);
        return `<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="36" height="36" rx="9" fill="${bg}"/><text x="20" y="24.5" text-anchor="middle" fill="#FFFFFF" font-family="Prompt,Arial,sans-serif" font-size="${fs}" font-weight="800" letter-spacing="0.3">${txt.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</text></svg>`;
    }

    function inferLogoType(item) {
        if (item.logoType && LOGO_SVGS[item.logoType]) return item.logoType;
        const v = String(item.iconValue || item.textIcon || '').toUpperCase().trim();
        if (v === 'PDF' || v === 'SPEC' || v === 'DOC' || v === 'MAN') return 'pdf';
        if (v === 'PPT' || v === 'DECK' || v === 'SLD') return 'ppt';
        if (v === 'XLS' || v === 'CMP' || v === 'PLAN' || v === 'TBL') return 'excel';
        if (v === 'WORD' || v === 'TRN' || v === 'OUT' || v === 'FORM' || v === 'REQ') return 'word';
        if (v === 'WEB' || v === 'SITE' || v === 'APP' || v === 'PORTAL' || v === 'DEMO') return 'web';
        if (v === 'ZIP' || v === 'DIR' || v === 'DRV' || v === 'ARC') return 'folder';
        if (v === 'VID' || v === 'YT' || v === 'VDO' || v === 'TUT') return 'video';
        if (v === 'CM') return 'cm';
        if (v === 'KEY' || v === 'LIC' || v === 'LMT') return 'key';
        if (v === 'ID' || v === 'REG' || v === 'ACC') return 'id';
        return null;
    }

    function renderCardLogo(item) {
        const imgSrc = item.img || (item.iconType === 'img' ? item.iconValue : '');
        if (imgSrc) {
            return `<div class="icon-frame img-frame"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(item.title)}"></div>`;
        }
        const inferred = inferLogoType(item);
        if (inferred && LOGO_SVGS[inferred]) {
            return `<div class="icon-frame img-frame" aria-hidden="true">${LOGO_SVGS[inferred]}</div>`;
        }
        return `<div class="icon-frame img-frame" aria-hidden="true">${buildBadgeSvg(item.textIcon || item.iconValue || 'DL', item.iconColor)}</div>`;
    }

    // Live Admin CMS Overrides Merger (Syncs custom items & edits from admin.html)
    function applyAdminOverridesToConfig() {
        const store = window.CI3D_ADMIN_OVERRIDES;
        if (!store || !store.products) return;

        const slug = CFG.slug || location.pathname.split('/').pop().replace(/\.html$/i, '');
        const pOv = store.products[slug];
        if (!pOv) return;

        ['th', 'en'].forEach(lang => {
            const d = CFG[lang];
            if (!d) return;
            const lOv = pOv[lang] || pOv;
            if (lOv.details) {
                d.details = {...d.details, ...lOv.details};
                d.heroDesc = lOv.heroDesc ?? d.heroDesc;
                d.versionPill = lOv.versionPill ?? d.versionPill;
            }
            ['install', 'trial', 'docs', 'sales'].forEach(tabKey => {
                if (lOv[tabKey] && Array.isArray(lOv[tabKey].groups)) {
                    const tab = d[tabKey] = {...d[tabKey],groups:lOv[tabKey].groups};
                    if (lOv[tabKey].allTabLabel) { tab.allTabLabel = lOv[tabKey].allTabLabel; tab.customAll = true; }
                    tab.hideAll = !!lOv[tabKey].hideAll;
                }
            });
            if (Array.isArray(lOv.faq)) {
                d.faq = Object.assign({}, d.faq || {}, { items: lOv.faq });
            }
        });
    }
    applyAdminOverridesToConfig();

    // Shared UI copy (TH / EN)
    const UI_STR = {
        th: {
            back: 'กลับหน้าหลัก',
            tabStory: 'เทคนิคการขาย',
            tabScripts: 'สคริปต์ส่งไลน์',
            storyLabelDefault: 'แนวทางเล่าเรื่องและปิดการขายหน้างาน',
            scriptSalesTitle: 'สคริปต์เทคนิคการขาย (พร้อมคัดลอกส่งไลน์)',
            hintClose: 'กดพื้นที่ว่างหรือปุ่ม ESC เพื่อปิดหน้าต่าง',
            btnCopySales: 'คัดลอกเทคนิคส่งไลน์',
            toastCopied: 'คัดลอกลิงก์แล้ว',
            toastScriptCopied: 'คัดลอกสคริปต์แล้ว',
            toastEmailCopied: 'คัดลอกอีเมลแล้ว',
            toastEmlDone: 'สร้างไฟล์ .eml แล้ว',
            copyBtn: 'คัดลอกส่งไลน์',
            copyLinkBtn: 'คัดลอกลิงก์',
            downloadBtnLabel: 'ดาวน์โหลด',
            nav: {
                navDetails: 'รายละเอียด',
                navInstall: 'ดาวน์โหลด',
                navTrial: 'ทดลองใช้',
                navDocs: 'คู่มือและวิธีการติดตั้ง',
                navSales: 'เอกสารฝ่ายขาย',
                navFaq: 'คำถามที่พบบ่อย'
            },
            shortcuts: {
                compare: 'ตารางเปรียบเทียบ',
                email: 'ส่งอีเมลลูกค้า',
                emailShort: 'ส่งอีเมล'
            },
            detailsHeading: 'รายละเอียดซอฟต์แวร์',
            summaryTitle: 'ข้อมูลสำคัญ',
            salesBtnLabel: 'เทคนิคการขาย',
            supportLabel: 'ทีมซัพพอร์ต CI-3D',
            email: {
                modalTitle: 'ส่งอีเมลให้ลูกค้า',
                lblTemplateSelect: 'เลือกรูปแบบข้อความอีเมล',
                lblTo: 'อีเมลลูกค้า',
                phTo: 'เช่น client@company.co.th',
                lblDate: 'วันและเวลานัดหมาย',
                lblClientName: 'ชื่อลูกค้า',
                lblClientCompany: 'ชื่อบริษัทลูกค้า',
                lblSenderName: 'ชื่อผู้ส่ง',
                phClientName: 'เช่น สมชาย',
                phClientCompany: 'เช่น บริษัท เอ บี ซี จำกัด',
                phSenderName: 'เช่น ณัฐพล',
                lblDemoLocation: 'สถานที่นัดพบ / ลิงก์ประชุม Online (ถ้ามี)',
                phDemoLocation: 'เช่น ออฟฟิศลูกค้า หรือลิงก์ Microsoft Teams / Google Meet',
                dateNonDemoHint: 'ใช้ในฟอร์มนัดหมาย Demo',
                lblManualEditHint: 'กำลังใช้ข้อความที่แก้ไขเอง (ลิงก์ด้านล่างจะถูกแนบท้ายอีเมลให้อัตโนมัติ)',
                btnResetTemplate: 'รีเซ็ตกลับเป็นแบบฟอร์ม',
                confirmDiscardManual: 'คุณมีการแก้ไขข้อความค้างไว้ ต้องการสลับฟอร์มและสร้างข้อความใหม่หรือไม่?',
                lblSubject: 'หัวข้ออีเมล',
                lblBody: '(มาตรฐาน TH Sarabun New 15pt)',
                btnModePreview: 'ตัวอย่างเมล (HTML)',
                btnModeEdit: 'แก้ไขข้อความ',
                lblPageLinksTitle: 'เลือกลิงก์จากหน้านี้เพื่อแนบในอีเมล',
                btnClearLinks: 'ล้างที่เลือก',
                lblAttachTitle: 'ภาพประกอบและไฟล์แนบจากเครื่อง',
                lblAttachAdd: 'เพิ่มภาพหรือไฟล์จากเครื่อง',
                lblAttachHint: 'กดสร้างไฟล์ร่างอีเมล (.eml) เพื่อเปิดใน Outlook ด้วยฟอนต์ TH Sarabun New 15pt พร้อมภาพและลิงก์ครบทันที (หรือกดคัดลอกเพื่อวางใน Outlook Web / Gmail)',
                btnCopy: 'คัดลอกอีเมล (HTML)',
                btnMailto: 'เปิดแอปอีเมล',
                btnEml: 'สร้างอีเมลมาตรฐาน (.eml)',
                defaultClientName: '........',
                defaultSenderName: 'ทีมงาน CI-3D',
                catAll: 'ทั้งหมด',
                catInstall: 'ดาวน์โหลด',
                catTrial: 'ทดลองใช้',
                catDocs: 'คู่มือติดตั้ง',
                catSales: 'เอกสารขาย',
                templates: [
                    { id: 'overview', title: 'รายละเอียดและฟีเจอร์' },
                    { id: 'demo', title: 'นัดหมาย Demo' },
                    { id: 'install', title: 'การติดตั้งและคู่มือ' },
                    { id: 'compare', title: 'ตารางเปรียบเทียบรุ่น' }
                ]
            }
        },
        en: {
            back: 'Back to Home',
            tabStory: 'Sales Techniques',
            tabScripts: 'Chat Script',
            storyLabelDefault: 'Real-World Sales Narrative',
            scriptSalesTitle: 'Sales Pitch Script (Ready for LINE / Chat)',
            hintClose: 'Click outside or press ESC to close',
            btnCopySales: 'Copy Sales Script',
            toastCopied: 'Link copied',
            toastScriptCopied: 'Script copied',
            toastEmailCopied: 'Email copied',
            toastEmlDone: '.eml draft created',
            copyBtn: 'Copy Script',
            copyLinkBtn: 'Copy Link',
            downloadBtnLabel: 'Download',
            nav: {
                navDetails: 'Details',
                navInstall: 'Downloads',
                navTrial: 'Free Trial',
                navDocs: 'Manuals & Setup',
                navSales: 'Sales Materials',
                navFaq: 'FAQ'
            },
            shortcuts: {
                compare: 'Plan Table',
                email: 'Send Email',
                emailShort: 'Email'
            },
            detailsHeading: 'Software Details',
            summaryTitle: 'Key Information',
            salesBtnLabel: 'Sales Techniques',
            supportLabel: 'CI-3D Technical Support',
            email: {
                modalTitle: 'Send Client Email',
                lblTemplateSelect: 'Choose Email Template',
                lblTo: 'Recipient Email',
                phTo: 'e.g. client@company.co.th',
                lblDate: 'Appointment Date & Time',
                lblClientName: 'Client Name',
                lblClientCompany: 'Client Company',
                lblSenderName: 'Your Name',
                phClientName: 'e.g. Somchai',
                phClientCompany: 'e.g. ABC Architects Co., Ltd.',
                phSenderName: 'e.g. Nutthaphon',
                lblDemoLocation: 'Meeting Venue / Online Link (Optional)',
                phDemoLocation: 'e.g. Client office or Microsoft Teams / Google Meet link',
                dateNonDemoHint: 'Used in Demo Appointment',
                lblManualEditHint: 'Using custom edited text (selected page links below are still appended automatically)',
                btnResetTemplate: 'Reset to Template',
                confirmDiscardManual: 'You have custom text edits. Switch template and regenerate the message?',
                lblSubject: 'Email Subject',
                lblBody: '(Standard TH Sarabun New 15pt)',
                btnModePreview: 'HTML Preview',
                btnModeEdit: 'Edit Text',
                lblPageLinksTitle: 'Select Links from This Page to Attach',
                btnClearLinks: 'Clear',
                lblAttachTitle: 'Images & Local File Attachments',
                lblAttachAdd: 'Add Local Image / File',
                lblAttachHint: 'Download the .eml draft for Outlook Desktop (TH Sarabun New 15pt), or copy rich HTML to paste directly into Outlook Web / Gmail.',
                btnCopy: 'Copy Email (HTML)',
                btnMailto: 'Open Mail App',
                btnEml: 'Create Standard Email (.eml)',
                defaultClientName: '...',
                defaultSenderName: 'CI-3D Team',
                catAll: 'All',
                catInstall: 'Downloads',
                catTrial: 'Free Trial',
                catDocs: 'Manuals',
                catSales: 'Sales Docs',
                templates: [
                    { id: 'overview', title: 'Product & Features' },
                    { id: 'demo', title: 'Demo Appointment' },
                    { id: 'install', title: 'Install & Setup Guide' },
                    { id: 'compare', title: 'Plan Comparison' }
                ]
            }
        }
    };

    // Outlook-bulletproof TH Sarabun New 15pt inline style helpers (Word HTML engine + Thai BiDi safe)
    const OUTLOOK_MSO_FONT = "font-family:'TH Sarabun New','Sarabun',Tahoma,Arial,sans-serif;mso-ascii-font-family:'TH Sarabun New';mso-hansi-font-family:'TH Sarabun New';mso-bidi-font-family:'TH Sarabun New';";
    const OUTLOOK_BODY_STYLE = `${OUTLOOK_MSO_FONT}font-size:15pt;line-height:1.45;color:#1f2937;`;
    const OUTLOOK_P_STYLE = `margin:0 0 8pt 0;${OUTLOOK_BODY_STYLE}`;
    const OUTLOOK_LI_STYLE = `margin:0 0 3pt 0;${OUTLOOK_BODY_STYLE}`;
    const OUTLOOK_H1_STYLE = `${OUTLOOK_MSO_FONT}font-size:17pt;font-weight:700;color:#1d4ed8;margin:0 0 10pt 0;line-height:1.35;`;
    const OUTLOOK_H2_STYLE = `${OUTLOOK_MSO_FONT}font-size:15pt;font-weight:700;color:#1d4ed8;margin:0 0 6pt 0;line-height:1.4;`;
    const OUTLOOK_LINK_STYLE = `color:#2563eb;text-decoration:underline;${OUTLOOK_MSO_FONT}font-size:15pt;`;
    const OUTLOOK_SIG_STYLE = `margin-top:16pt;padding-top:10pt;border-top:1px solid #e2e8f0;${OUTLOOK_MSO_FONT}font-size:15pt;line-height:1.45;color:#475569;`;
    const OUTLOOK_CELL_STYLE = `border:1px solid #cbd5e1;padding:6pt 8pt;${OUTLOOK_MSO_FONT}font-size:15pt;line-height:1.35;color:#1f2937;`;
    const OUTLOOK_TH_STYLE = `border:1px solid #cbd5e1;padding:6pt 8pt;${OUTLOOK_MSO_FONT}font-size:15pt;font-weight:700;line-height:1.35;color:#0f172a;`;

    // State
    let currentLang = localStorage.getItem('ci3d_lang') || localStorage.getItem('ci3d_archicad_lang') || 'th';
    if (currentLang !== 'en') currentLang = 'th';

    let activeEmailTemplate = 'overview';
    let emailViewMode = 'preview';
    let isManualBodyEdit = false;
    let activeLinkCategory = 'all';
    const selectedPageLinkIds = new Set();
    let emailAttachments = [];
    let glassActiveTab = 'story';
    let dtPopoverOpen = false;
    let dtViewYear = new Date().getFullYear();
    let dtViewMonth = new Date().getMonth();
    const DT_TIME_SLOTS = ['09:00', '10:00', '10:30', '11:00', '13:00', '13:30', '14:00', '14:30', '15:00', '16:00', '16:30', '17:00'];

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function escapeAttr(str) {
        return String(str == null ? '' : str)
            .replace(/\\/g, '\\\\')
            .replace(/'/g, "\\'")
            .replace(/\n/g, '\\n');
    }

    function getLangData(lang) {
        return CFG[lang] || CFG.th;
    }

    function getUi(lang) {
        return UI_STR[lang] || UI_STR.th;
    }

    function getSupportInfo(lang) {
        const sup = CFG.support || {};
        const isEn = lang === 'en';
        return {
            phone: isEn ? (sup.phoneEn || '+66 90 198 6308') : (sup.phoneTh || '090-198-6308'),
            phoneTh: sup.phoneTh || '090-198-6308',
            email: sup.email || 'support.ci3d@applicadthai.com',
            teamName: isEn ? (sup.teamNameEn || 'CI-3D Technical Support') : (sup.teamNameTh || 'ฝ่ายสนับสนุนเทคนิค CI-3D'),
            stripLabel: isEn ? (sup.stripLabelEn || 'CI-3D Technical Support') : (sup.stripLabelTh || 'ทีมซัพพอร์ต CI-3D')
        };
    }

    function mountShellMarkup() {
        const root = document.getElementById('productAppRoot');
        if (!root) return;
        root.innerHTML = `
            <div class="page-container">
                <div class="top-crumb-bar">
                    <a href="../index.html" class="back-btn" id="backBtn">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span id="backBtnLabel">กลับหน้าหลัก</span>
                    </a>
                </div>

                <header class="product-hero-card">
                    <div class="hero-identity">
                        <div class="hero-logo-box">
                            <img src="${escapeHtml(CFG.logoSrc)}" alt="${escapeHtml(CFG.logoAlt || CFG.brandName)}">
                        </div>
                        <div>
                            <div class="hero-title-row">
                                <h1 class="page-title">${escapeHtml(CFG.brandName)}</h1>
                                <span class="version-pill" id="versionPill"></span>
                            </div>
                            <p class="page-desc" id="heroDesc"></p>
                        </div>
                    </div>
                </header>

                <div class="layout-grid">
                    <aside class="sidebar hscroll-shell">
                        <button type="button" class="sidebar-scroll-btn left" aria-label="เลื่อนซ้าย" onclick="document.getElementById('sidebarMenu')?.scrollBy({left:-180,behavior:'smooth'})">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
                        </button>
                        <ul class="sidebar-menu" id="sidebarMenu">
                            <li>
                                <a href="#tab-details" class="active" data-tab="tab-details">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                                    <span data-i18n="navDetails">รายละเอียด</span>
                                </a>
                            </li>
                            <li>
                                <a href="#tab-install" data-tab="tab-install">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                    <span data-i18n="navInstall">ดาวน์โหลด</span>
                                    <span class="nav-count" id="countInstall">0</span>
                                </a>
                            </li>
                            <li>
                                <a href="#tab-trial" data-tab="tab-trial">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                                    <span data-i18n="navTrial">ทดลองใช้</span>
                                    <span class="nav-count" id="countTrial">0</span>
                                </a>
                            </li>
                            <li>
                                <a href="#tab-docs" data-tab="tab-docs">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                                    <span data-i18n="navDocs">คู่มือและวิธีการติดตั้ง</span>
                                    <span class="nav-count" id="countDocs">0</span>
                                </a>
                            </li>
                            <li>
                                <a href="#tab-sales" data-tab="tab-sales">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                                    <span data-i18n="navSales">เอกสารฝ่ายขาย</span>
                                    <span class="nav-count" id="countSales">0</span>
                                </a>
                            </li>
                            <li>
                                <a href="#tab-faq" data-tab="tab-faq">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                                    <span data-i18n="navFaq">คำถามที่พบบ่อย</span>
                                    <span class="nav-count" id="countFaq">0</span>
                                </a>
                            </li>
                        </ul>
                        <button type="button" class="sidebar-scroll-btn right" aria-label="เลื่อนขวา" onclick="document.getElementById('sidebarMenu')?.scrollBy({left:180,behavior:'smooth'})">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                        </button>
                    </aside>

                    <main class="content-area">
                        <section id="tab-details" class="content-section active-section"></section>
                        <section id="tab-install" class="content-section"></section>
                        <section id="tab-trial" class="content-section"></section>
                        <section id="tab-docs" class="content-section"></section>
                        <section id="tab-sales" class="content-section"></section>
                        <section id="tab-faq" class="content-section"></section>
                    </main>
                </div>
            </div>

            <!-- EMAIL COMPOSER MODAL -->
            <div id="emailModalBackdrop" class="modal-backdrop" onclick="handleBackdropClick(event)">
                <div class="email-modal" role="dialog" aria-modal="true" aria-labelledby="emailModalTitle">
                    <div class="modal-header">
                        <h3 id="emailModalTitle">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                            <span id="emailModalHeading">ส่งอีเมลให้ลูกค้า</span>
                        </h3>
                        <button type="button" class="modal-close" onclick="closeEmailModal()" aria-label="Close">&times;</button>
                    </div>

                    <div class="modal-body">
                        <div>
                            <span class="template-section-label" id="lblTemplateSelect">เลือกรูปแบบข้อความอีเมล</span>
                            <div class="template-grid" id="emailTemplateGrid"></div>
                        </div>

                        <div class="form-grid-2">
                            <div class="infield-box">
                                <input type="email" id="emailTo" class="infield-input" placeholder="เช่น client@company.co.th">
                                <label id="lblEmailTo" class="infield-label" for="emailTo">อีเมลลูกค้า</label>
                            </div>
                            <div class="infield-box">
                                <div class="dt-picker-wrap" id="dtPickerWrap">
                                    <input type="hidden" id="emailDatePicker">
                                    <input type="hidden" id="emailTimePicker" value="14:00">
                                    <button type="button" id="dtPickerTrigger" class="dt-trigger-btn" onclick="toggleDateTimePopover(event)" aria-expanded="false" aria-haspopup="dialog">
                                        <span class="dt-trigger-left">
                                            <span class="dt-seg-val">
                                                <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                                <span id="dtDisplayDate">...</span>
                                            </span>
                                            <span class="dt-seg-sep"></span>
                                            <span class="dt-seg-val">
                                                <svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                                                <span id="dtDisplayTime">14:00 น.</span>
                                            </span>
                                        </span>
                                        <svg class="dt-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                                    </button>
                                    <label id="lblEmailDate" class="infield-label floated" for="dtPickerTrigger">วันและเวลานัดหมาย</label>
                                    <div class="dt-popover" id="dtPopover" role="dialog" onclick="event.stopPropagation()"></div>
                                </div>
                                <span class="date-preview-pill" id="emailDateFormattedHint" style="display:none;"></span>
                            </div>
                        </div>

                        <div class="form-grid-3">
                            <div class="infield-box">
                                <input type="text" id="emailClientName" class="infield-input" placeholder="เช่น สมชาย" oninput="rebuildEmailDraft(false)">
                                <label id="lblClientName" class="infield-label" for="emailClientName">ชื่อลูกค้า</label>
                            </div>
                            <div class="infield-box">
                                <input type="text" id="emailClientCompany" class="infield-input" placeholder="เช่น บริษัท เอ บี ซี จำกัด" oninput="rebuildEmailDraft(false)">
                                <label id="lblClientCompany" class="infield-label" for="emailClientCompany">ชื่อบริษัทลูกค้า</label>
                            </div>
                            <div class="infield-box">
                                <input type="text" id="emailSenderName" class="infield-input" placeholder="เช่น ณัฐพล" oninput="rebuildEmailDraft(false)">
                                <label id="lblSenderName" class="infield-label" for="emailSenderName">ชื่อผู้ส่ง</label>
                            </div>
                        </div>

                        <div class="infield-box" id="demoLocationGroup" style="display:none;">
                            <input type="text" id="emailDemoLocation" class="infield-input" placeholder="เช่น ออฟฟิศลูกค้า หรือลิงก์ Microsoft Teams / Google Meet" oninput="rebuildEmailDraft(false)">
                            <label id="lblDemoLocation" class="infield-label" for="emailDemoLocation">สถานที่นัดพบ / ลิงก์ประชุม Online (ถ้ามี)</label>
                        </div>

                        <div class="field-group">
                            <label id="lblEmailSubject" for="emailSubject">หัวข้ออีเมล</label>
                            <input type="text" id="emailSubject" class="field-input">
                        </div>

                        <div class="field-group">
                            <div class="email-body-bar">
                                <label id="lblEmailBody" for="emailBody">(มาตรฐาน TH Sarabun New 15pt)</label>
                                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                                    <div class="body-mode-switch" role="tablist">
                                        <button type="button" class="body-mode-btn active" id="btnModePreview" onclick="setEmailViewMode('preview')">ตัวอย่างเมล (HTML)</button>
                                        <button type="button" class="body-mode-btn" id="btnModeEdit" onclick="setEmailViewMode('edit')">แก้ไขข้อความ</button>
                                    </div>
                                </div>
                            </div>
                            <div id="manualEditBar" class="manual-edit-bar">
                                <span id="lblManualEditHint">กำลังใช้ข้อความที่แก้ไขเอง (ลิงก์ด้านล่างจะถูกแนบท้ายอีเมลให้อัตโนมัติ)</span>
                                <button type="button" class="reset-tpl-btn" id="btnResetTemplate" onclick="resetManualEditToTemplate()">รีเซ็ตกลับเป็นแบบฟอร์ม</button>
                            </div>
                            <div id="emailHtmlPreview" class="email-html-preview"></div>
                            <textarea id="emailBody" class="field-textarea" style="display:none;" oninput="handleManualBodyEdit()"></textarea>
                        </div>

                        <div class="attach-box">
                            <div class="attach-head">
                                <span class="attach-title">
                                    <span id="lblPageLinksTitle">เลือกลิงก์จากหน้านี้เพื่อแนบในอีเมล</span>
                                    <span class="sel-count-badge" id="selectedLinksCount">0</span>
                                </span>
                                <button type="button" class="copy-btn" onclick="clearSelectedPageLinks()" id="btnClearLinks">ล้างที่เลือก</button>
                            </div>
                            <div class="link-cat-tabs" id="linkCatTabs"></div>
                            <div class="page-link-chips" id="pageLinkChips"></div>
                        </div>

                        <div class="attach-box">
                            <div class="attach-head">
                                <span class="attach-title" id="lblAttachTitle">ภาพประกอบและไฟล์แนบจากเครื่อง</span>
                                <label class="attach-upload-btn" for="extraFileInput">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                    <span id="lblAttachAdd">เพิ่มภาพหรือไฟล์จากเครื่อง</span>
                                </label>
                                <input type="file" id="extraFileInput" multiple accept="image/*,.pdf,.pptx,.docx,.xlsx,.zip" style="display:none;" onchange="handleExtraFiles(event)">
                            </div>
                            <div class="attach-grid" id="attachGrid"></div>
                            <div class="attach-hint" id="lblAttachHint"></div>
                        </div>
                    </div>

                    <div class="modal-footer">
                        <button type="button" class="btn-outline-sec" onclick="copyEmailDraft()">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                            <span id="btnCopyEmailText">คัดลอกอีเมล (HTML)</span>
                        </button>
                        <button type="button" class="btn-outline-sec" onclick="openMailtoClient()">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                            <span id="btnMailtoText">เปิดแอปอีเมล</span>
                        </button>
                        <button type="button" class="btn-primary-solid" onclick="downloadEmlWithAttachments()">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                            <span id="btnEmlText">สร้างอีเมลมาตรฐาน (.eml)</span>
                        </button>
                    </div>
                </div>
            </div>

            <!-- LIQUID GLASS TRANSLUCENT POP-UP MODAL (SALES TECHNIQUES) -->
            <div id="liquidGlassModal" class="lg-backdrop" role="dialog" aria-modal="true" aria-hidden="true" onclick="if(event.target === this) closeGlassModal()">
                <div class="lg-popup-shell">
                    <div class="lg-aura" aria-hidden="true"></div>
                    <div class="lg-popup" id="liquidGlassContent"></div>
                </div>
            </div>

            <div id="copyToast" class="toast">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span id="toastText">คัดลอกข้อมูลสำเร็จ</span>
            </div>

            <footer>
                Copyright &copy; 2026 CI3D Support. All rights reserved.
            </footer>
        `;
    }

    function renderCompareCell(val) {
        if (val === true) return '<span class="sym-yes" aria-label="Yes">✓</span>';
        if (val === false) return '<span class="sym-no" aria-label="No">—</span>';
        return escapeHtml(val);
    }

    function normalizeGroups(tabObj, defaultTitle, defaultColor) {
        if (!tabObj) return [];
        if (Array.isArray(tabObj.groups)) return tabObj.groups;
        if (Array.isArray(tabObj.items) && tabObj.items.length > 0) {
            return [{ id: 'main', color: defaultColor || 'blue', tabLabel: defaultTitle, title: defaultTitle, items: tabObj.items }];
        }
        return [];
    }

    function resolveShareUrl(rawUrl) {
        const u = String(rawUrl || '').trim();
        if (!u || /^(https?:|mailto:|tel:|#)/i.test(u)) return u;
        try {
            const abs = new URL(u, window.location.href).href;
            if (/^(file:|http:\/\/(localhost|127\.0\.0\.1))/i.test(abs)) {
                const m = abs.match(/\/(docs|products|api|images)\/.+$/i);
                if (m) return 'https://ci-3dteam.github.io/CI-Site-tool' + m[0];
            }
            return abs;
        } catch (e) {
            return u;
        }
    }

    function buildCopyPayload(entry, defaultBtnLabel) {
        const title = String(entry.title || '').trim();
        const url1 = resolveShareUrl(entry.url);
        const url2 = resolveShareUrl(entry.url2);
        const label1 = String(entry.btnLabel || defaultBtnLabel || '').trim();
        const label2 = String(entry.btnLabel2 || '').trim();
        const lines = [];
        if (title) lines.push(title);
        if (url2) {
            lines.push(label2 ? `${label2} : ${url2}` : url2);
            if (url1) lines.push(label1 ? `${label1} : ${url1}` : url1);
        } else if (url1) {
            const genericRe = /^(ดาวน์โหลด|ดาวน์โหลดไฟล์|ดาวน์โหลด pdf|เปิดลิงก์|เปิดคู่มือ|เปิดเอกสาร|เปิดไฟล์|เปิด pdf|เปิดเว็บ|เปิดดู|ดูเพิ่มเติม|ดูคู่มือ|เข้าชมเว็บไซต์|เข้าใช้งาน|download|download file|open|open link|open pdf|open guide|open manual|open document|view|visit)$/i;
            if (entry.btnLabel && !genericRe.test(label1)) {
                lines.push(`${label1} : ${url1}`);
            } else {
                lines.push(url1);
            }
        }
        return lines.join('\n');
    }

    function renderSubItemRow(sub, defaultBtnLabel, copyLabel) {
        const btn1Label = sub.btnLabel || defaultBtnLabel;
        const btn1Cls = sub.btnPrimary ? 'dl-mini-btn primary' : 'dl-mini-btn';
        const btn2Html = sub.url2
            ? `<a href="${escapeHtml(sub.url2)}" target="_blank" rel="noopener" class="${sub.btn2Primary ? 'dl-mini-btn primary' : 'dl-mini-btn'}">${escapeHtml(sub.btnLabel2)}</a>`
            : '';
        const copyPayload = buildCopyPayload(sub, defaultBtnLabel);
        return `
            <div class="dl-ver-item" data-subsearch="${escapeHtml((sub.title + ' ' + (sub.sub || '') + ' ' + btn1Label + ' ' + (sub.btnLabel2 || '')).toLowerCase())}">
                <div class="dl-ver-info">
                    <div class="dl-ver-title">${sub.latest ? '<span class="dl-latest-dot" aria-hidden="true"></span>' : ''}<span>${escapeHtml(sub.title)}</span></div>
                    ${sub.sub ? `<div class="dl-ver-sub">${escapeHtml(sub.sub)}</div>` : ''}
                </div>
                <div class="dl-ver-actions">
                    <a href="${escapeHtml(sub.url)}" target="_blank" rel="noopener" class="${btn1Cls}">${escapeHtml(btn1Label)}</a>
                    ${btn2Html}
                    <button type="button" class="dl-mini-copy" title="${escapeAttr(copyLabel)}" aria-label="${escapeAttr(copyLabel)}" data-copy="${escapeHtml(copyPayload)}" onclick="copyToClipboard(event, this.dataset.copy)">${COPY_ICON}</button>
                </div>
            </div>
        `;
    }

    function renderGroupedCard(item, defaultBtnLabel, copyLabel) {
        const iconHtml = renderCardLogo(item);
        const btn1Label = item.btnLabel || defaultBtnLabel;
        const btn1Cls = item.btnPrimary ? 'btn-pill btn-os-primary' : 'btn-pill';
        const btn2Html = item.url2
            ? `<a href="${escapeHtml(item.url2)}" target="_blank" rel="noopener" class="${item.btn2Primary ? 'btn-pill btn-os-primary' : 'btn-pill'}">${escapeHtml(item.btnLabel2)}</a>`
            : '';
        const copyPayload = buildCopyPayload(item, defaultBtnLabel);
        const hasDrawer = Array.isArray(item.subItems) && item.subItems.length > 0;
        const isCollapsible = hasDrawer && Boolean(item.collapsible);
        const isDefaultOpen = hasDrawer ? (isCollapsible ? Boolean(item.defaultOpen) : true) : false;
        const toggleText = item.drawerLabel
            || (currentLang === 'th' ? `${item.subItems?.length || 0} รายการ` : `${item.subItems?.length || 0} ${item.subItems?.length === 1 ? 'item' : 'items'}`);
        const actionsHtml = isCollapsible ? `
                <button type="button" class="dl-drawer-toggle" aria-expanded="${isDefaultOpen ? 'true' : 'false'}" onclick="toggleInstallDrawer(this)">
                    <span>${escapeHtml(toggleText)}</span>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5" stroke="currentColor" stroke-width="2" fill="none"/></svg>
                </button>` : hasDrawer ? '' : `
                <div class="row-actions">
                    <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener" class="${btn1Cls}">${escapeHtml(btn1Label)}</a>
                    ${btn2Html}
                    <button type="button" class="copy-btn" data-copy="${escapeHtml(copyPayload)}" onclick="copyToClipboard(event, this.dataset.copy)">
                        ${COPY_ICON}
                        <span>${escapeHtml(copyLabel)}</span>
                    </button>
                </div>`;

        const rowHtml = `
            <div class="row-card">
                <div class="row-left">
                    ${iconHtml}
                    <div class="app-info">
                        <h4><span>${escapeHtml(item.title)}</span></h4>
                        <p>${escapeHtml(item.desc)}</p>
                    </div>
                </div>
                ${actionsHtml}
            </div>
        `;

        if (!hasDrawer) {
            return `<div class="dl-card-wrap" data-has-drawer="0">${rowHtml}</div>`;
        }

        const subResourcesHtml = (Array.isArray(item.subResources) && item.subResources.length > 0)
            ? `
                <div class="dl-sub-res-wrap">
                    <div class="dl-sub-res-label">${escapeHtml(item.subResourcesTitle || '')}</div>
                    <div class="dl-ver-grid">
                        ${item.subResources.map(sr => renderSubItemRow(sr, defaultBtnLabel, copyLabel)).join('')}
                    </div>
                </div>
            `
            : '';

        const wrapCls = ['dl-card-wrap'];
        if (isCollapsible) wrapCls.push('dl-collapsible');
        if (isDefaultOpen) wrapCls.push('open');

        return `
            <div class="${wrapCls.join(' ')}" data-has-drawer="1" data-default-open="${isDefaultOpen ? 'true' : 'false'}" data-expanded="${isDefaultOpen ? 'true' : 'false'}" data-card-id="${escapeAttr(item.id || '')}">
                ${rowHtml}
                <div class="dl-drawer">
                    <div class="dl-ver-grid">
                        ${item.subItems.map(sub => renderSubItemRow(sub, defaultBtnLabel, copyLabel)).join('')}
                    </div>
                    ${subResourcesHtml}
                </div>
            </div>
        `;
    }

    function groupVersionedInstallCards(tabKey, group) {
        const items = group.items || [];
        if (tabKey !== 'install' || items.length < 2) return items;
        const isTh = currentLang === 'th';

        if (group.id === 'legacy' && items.length >= 4 && !items.some(i => i.subItems?.length)) {
            const subItems = items.map((it, idx) => ({ ...it, sub: it.desc || it.sub, latest: idx === 0 }));
            return [{
                id: 'legacy_box_' + (CFG.slug || 'prod'),
                title: group.title || (isTh ? 'รุ่นเดิม (Legacy)' : 'Legacy Versions'),
                desc: isTh ? `รวมตัวติดตั้งรุ่นเดิม ${subItems.length} เวอร์ชัน` : `${subItems.length} legacy versions`,
                img: items[0].img,
                logoType: items[0].logoType,
                drawerLabel: isTh ? `${subItems.length} เวอร์ชัน` : `${subItems.length} versions`,
                collapsible: true,
                defaultOpen: true,
                subItems
            }];
        }

        const matchFamily = (title) => {
            const t = String(title || '').trim();
            let m;
            if ((m = /^(GstarCAD\s+20\d{2})\b/i.exec(t))) return { key: m[1].toLowerCase(), title: m[1] };
            if (/^CADprofi\s+20\d{2}\b/i.test(t)) return { key: 'cadprofi', title: 'CADprofi', isVerList: true };
            if (/^Prota\s+Steel\s+Viewer\s+20\d{2}\b/i.test(t)) return { key: 'prota-steel-viewer', title: 'Prota Steel Viewer', isVerList: true };
            if (/^ProtaBIM\s+for\s+Revit\s+20\d{2}\b/i.test(t)) return { key: 'protabim-revit', title: 'ProtaBIM for Revit', isVerList: true };
            if (/^D5\s+Render\b/i.test(t)) return { key: 'd5-render', title: 'D5 Render', isVerList: true };
            if (/^(?:Chaos\s+)?Enscape\b/i.test(t)) return { key: 'enscape', title: 'Chaos Enscape', isVerList: true };
            if (/^Artlantis\s+2021\b/i.test(t)) return { key: 'artlantis-2021', title: 'Artlantis 2021' };
            if (/^SketchUp\s+(?:Pro|Studio)\s+2024\b/i.test(t)) return { key: 'sketchup-2024', title: 'SketchUp Pro 2024' };
            if (/^SketchUp\s+(?:Pro|Studio)\s+2023\b/i.test(t)) return { key: 'sketchup-2023', title: 'SketchUp 2023' };
            return null;
        };

        const buckets = new Map();
        const order = [];
        for (const item of items) {
            if (item.subItems?.length || item.subResources?.length) {
                order.push({ single: item });
                continue;
            }
            const fam = matchFamily(item.title);
            if (!fam) {
                order.push({ single: item });
                continue;
            }
            if (!buckets.has(fam.key)) {
                buckets.set(fam.key, { fam, list: [] });
                order.push({ key: fam.key });
            }
            buckets.get(fam.key).list.push(item);
        }

        const cards = [];
        let firstBoxDone = false;
        for (const entry of order) {
            if (entry.single) { cards.push(entry.single); continue; }
            const { fam, list } = buckets.get(entry.key);
            if (list.length < 2) { cards.push(list[0]); continue; }
            const subItems = list.map((it, idx) => ({ ...it, sub: it.desc || it.sub, latest: idx === 0 }));
            const unit = fam.isVerList ? (isTh ? 'เวอร์ชัน' : 'versions') : (isTh ? 'รายการ' : 'items');
            const openNow = !firstBoxDone || !!fam.isVerList;
            firstBoxDone = true;
            cards.push({
                id: 'verbox_' + fam.key,
                title: fam.title,
                desc: isTh ? `รวม ${subItems.length} ${unit}` : `${subItems.length} ${unit}`,
                img: list[0].img,
                logoType: list[0].logoType,
                drawerLabel: `${subItems.length} ${unit}`,
                collapsible: true,
                defaultOpen: openNow,
                subItems
            });
        }
        return cards;
    }

    function renderGroupedTabSection(tabKey, sectionId, dataObj, fallbackHeading, defaultBtnLabel, copyLabel) {
        if (!window.__activeGroupCats) window.__activeGroupCats = {};
        const groups = normalizeGroups(dataObj, fallbackHeading, 'blue');
        const previous = window.__activeGroupCats[tabKey];
        const activeCat = groups.some(g=>g.id===previous) ? previous :
            (dataObj?.hideAll && groups.length ? groups[0].id : 'all');
        window.__activeGroupCats[tabKey] = activeCat;
        const totalCount = groups.reduce((sum, g) => sum + (g.items || []).length, 0);
        const filterInputId = `filter_${tabKey}`;
        const allLabel = (dataObj && dataObj.allTabLabel) || (currentLang === 'en' ? 'All' : 'ทั้งหมด');
        const unitLabel = (dataObj && dataObj.unitLabel) || (currentLang === 'en' ? 'items' : 'รายการ');
        const ph = (dataObj && dataObj.filterPlaceholder) || (currentLang === 'en' ? 'Search...' : 'ค้นหา...');

        const showSubTabs = groups.length > 1 || (groups.length === 1 && !dataObj?.hideAll && !!dataObj?.customAll);
        const subTabsHtml = showSubTabs ? `
            <div class="dl-sub-tabs" role="tablist">
                <button type="button" style="${dataObj?.hideAll ? 'display:none' : ''}" class="dl-sub-tab ${activeCat === 'all' ? 'active' : ''}" data-cat="all" onclick="setGroupedTabCategory('${tabKey}', '${sectionId}', 'all')">
                    <span>${escapeHtml(allLabel)}</span>
                    <span class="dl-sub-cnt">${totalCount}</span>
                </button>
                ${groups.map(g => `
                    <button type="button" class="dl-sub-tab ${activeCat === g.id ? 'active' : ''}" data-cat="${escapeHtml(g.id)}" onclick="setGroupedTabCategory('${tabKey}', '${sectionId}', '${escapeAttr(g.id)}')">
                        <span>${escapeHtml(g.tabLabel || g.title)}</span>
                        <span class="dl-sub-cnt">${(g.items || []).length}</span>
                    </button>
                `).join('')}
            </div>
        ` : '';

        document.getElementById(sectionId).innerHTML = `
            <div class="section-header-flex">
                <h2 class="section-title">${escapeHtml((dataObj && dataObj.heading) || fallbackHeading)}</h2>
                <input type="text" class="quick-filter" id="${filterInputId}" placeholder="${escapeHtml(ph)}" oninput="filterGroupedTab('${tabKey}', '${sectionId}')">
            </div>
            ${subTabsHtml}
            <div class="dl-groups-container">
                ${groups.map((group, gi) => {
                    const colors = ['blue', 'green', 'purple', 'amber'];
                    const col = group.color || colors[gi % colors.length];
                    return `
                        <div class="dl-group-block" data-group-id="${escapeHtml(group.id || ('g_' + gi))}">
                            <div class="dl-group-head">
                                <span class="dl-group-dot ${escapeHtml(col)}"></span>
                                <span>${escapeHtml(group.title || fallbackHeading)}</span>
                                <span class="dl-group-pill ${escapeHtml(col)}">${(group.items || []).length} ${escapeHtml(unitLabel)}</span>
                            </div>
                            <div class="list-wrapper">
                                ${groupVersionedInstallCards(tabKey, group).map(item => renderGroupedCard(item, defaultBtnLabel, copyLabel)).join('')}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        filterGroupedTab(tabKey, sectionId);
        return totalCount;
    }

    function toggleInstallDrawer(btn) {
        const wrap = btn.closest('.dl-card-wrap');
        if (!wrap) return;
        const isOpen = wrap.classList.toggle('open');
        wrap.dataset.expanded = String(isOpen);
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    function scrollWindowInstant(y) {
        const html = document.documentElement;
        const prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, Math.max(0, y));
        html.style.scrollBehavior = prev;
    }

    function clearScrollLockMinHeights() {
        document.querySelectorAll('.dl-groups-container, .content-area').forEach(el => {
            if (el.dataset && el.dataset.scrollLockMin === '1') {
                el.style.minHeight = '';
                delete el.dataset.scrollLockMin;
            }
        });
    }

    if (!window.__ci3dScrollLockCleanupBound) {
        window.__ci3dScrollLockCleanupBound = true;
        window.addEventListener('scroll', () => {
            if ((window.scrollY || window.pageYOffset || 0) <= 12) {
                clearScrollLockMinHeights();
            }
        }, { passive: true });
    }

    function lockScrollHeight(container, targetScrollY) {
        if (!container || targetScrollY <= 0) return;
        const neededDocH = Math.ceil(targetScrollY + window.innerHeight);
        if (document.documentElement.scrollHeight >= neededDocH) return;

        const curScrollY = window.scrollY || window.pageYOffset || 0;
        const containerAbsTop = container.getBoundingClientRect().top + curScrollY;
        let minH = Math.ceil(Math.max(container.offsetHeight, neededDocH - containerAbsTop));
        container.style.minHeight = minH + 'px';
        container.dataset.scrollLockMin = '1';

        let curDocH = document.documentElement.scrollHeight;
        if (curDocH > neededDocH) {
            minH = Math.max(0, minH - (curDocH - neededDocH));
            container.style.minHeight = minH + 'px';
            curDocH = document.documentElement.scrollHeight;
        }
        if (curDocH < neededDocH) {
            container.style.minHeight = Math.ceil(minH + (neededDocH - curDocH)) + 'px';
        }
    }

    function nudgeHorizontalOnly(bar, btn) {
        if (!bar || !btn || bar.scrollWidth <= bar.clientWidth + 1) return;
        const btnLeft = btn.offsetLeft;
        const btnRight = btnLeft + btn.offsetWidth;
        const viewLeft = bar.scrollLeft;
        const viewRight = viewLeft + bar.clientWidth;
        if (btnLeft < viewLeft + 6 || btnRight > viewRight - 6) {
            const targetLeft = Math.max(0, btnLeft - (bar.clientWidth - btn.offsetWidth) / 2);
            bar.scrollTo({ left: targetLeft, behavior: 'smooth' });
        }
    }

    function setGroupedTabCategory(tabKey, sectionId, cat) {
        if (!window.__activeGroupCats) window.__activeGroupCats = {};
        window.__activeGroupCats[tabKey] = cat || 'all';
        const sec = document.getElementById(sectionId);
        const bar = sec ? sec.querySelector('.dl-sub-tabs') : null;
        const container = sec ? sec.querySelector('.dl-groups-container') : null;
        const prevScrollY = window.scrollY || window.pageYOffset || 0;
        const beforeBarTop = bar ? bar.getBoundingClientRect().top : null;
        let activeBtn = null;

        if (sec) {
            sec.querySelectorAll('.dl-sub-tab').forEach(btn => {
                const isActive = btn.getAttribute('data-cat') === window.__activeGroupCats[tabKey];
                btn.classList.toggle('active', isActive);
                if (isActive) activeBtn = btn;
            });
        }
        if (container) {
            container.style.minHeight = '';
            delete container.dataset.scrollLockMin;
        }

        filterGroupedTab(tabKey, sectionId, true);

        if (prevScrollY > 0) {
            lockScrollHeight(container, prevScrollY);
            scrollWindowInstant(prevScrollY);
            if (bar && beforeBarTop !== null) {
                const diff = bar.getBoundingClientRect().top - beforeBarTop;
                if (Math.abs(diff) > 0.5) {
                    const adjustedY = Math.max(0, (window.scrollY || window.pageYOffset || 0) + diff);
                    lockScrollHeight(container, adjustedY);
                    scrollWindowInstant(adjustedY);
                }
            }
        }
        nudgeHorizontalOnly(bar, activeBtn);
    }

    function filterGroupedTab(tabKey, sectionId, fromSubTabClick) {
        const sec = document.getElementById(sectionId);
        if (!sec) return;
        const input = document.getElementById(`filter_${tabKey}`);
        const filter = (input ? input.value : '').toLowerCase().trim();
        const activeCat = (window.__activeGroupCats && window.__activeGroupCats[tabKey]) || 'all';

        sec.querySelectorAll('.dl-group-block').forEach(groupEl => {
            const gid = groupEl.getAttribute('data-group-id');
            const catMatch = (activeCat === 'all' || activeCat === gid);
            if (!catMatch) {
                groupEl.style.display = 'none';
                return;
            }
            let visibleCount = 0;
            groupEl.querySelectorAll('.dl-card-wrap').forEach(wrap => {
                const hasDrawer = wrap.getAttribute('data-has-drawer') === '1';
                const mainRow = wrap.querySelector(':scope > .row-card');
                const mainText = (mainRow ? mainRow.innerText : '').toLowerCase();
                const subEls = [...wrap.querySelectorAll('.dl-ver-item')];

                if (!filter) {
                    wrap.style.display = 'block';
                    subEls.forEach(se => { se.style.display = 'flex'; });
                    if (hasDrawer) {
                        const toggle = wrap.querySelector('.dl-drawer-toggle');
                        const fallback = wrap.dataset.defaultOpen !== 'false';
                        const expanded = !toggle || (wrap.dataset.expanded ? wrap.dataset.expanded === 'true' : fallback);
                        wrap.classList.toggle('open', expanded);
                        toggle?.setAttribute('aria-expanded', String(expanded));
                    }
                    visibleCount++;
                } else {
                    const mainMatch = mainText.indexOf(filter) > -1;
                    let subMatches = 0;
                    subEls.forEach(se => {
                        const sText = (se.getAttribute('data-subsearch') || se.innerText || '').toLowerCase();
                        const ok = mainMatch || sText.indexOf(filter) > -1;
                        se.style.display = ok ? 'flex' : 'none';
                        if (sText.indexOf(filter) > -1) subMatches++;
                    });
                    const showCard = mainMatch || subMatches > 0;
                    wrap.style.display = showCard ? 'block' : 'none';
                    if (hasDrawer && showCard) {
                        wrap.classList.add('open');
                        const tog = wrap.querySelector('.dl-drawer-toggle');
                        if (tog) tog.setAttribute('aria-expanded', 'true');
                    }
                    if (showCard) visibleCount++;
                }
            });
            groupEl.style.display = visibleCount > 0 ? 'block' : 'none';
        });
    }

    function jumpToSection(elId) {
        const target = document.getElementById(elId);
        if (!target) return;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.remove('jump-highlight');
        void target.offsetWidth;
        target.classList.add('jump-highlight');
    }


    function enableHorizontalDragScroll(el) {
        if (!el || el.dataset.hdragBound === '1') return;
        el.dataset.hdragBound = '1';
        let isDown = false, startX = 0, startScroll = 0, dragged = false;

        const syncOverflow = () => {
            const overflows = el.scrollWidth > el.clientWidth + 2;
            el.classList.toggle('is-hscroll', overflows);
            const canL = overflows && el.scrollLeft > 4;
            const canR = overflows && (el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
            el.classList.toggle('can-scroll-left', canL);
            el.classList.toggle('can-scroll-right', canR);
            const shell = el.closest('.hscroll-shell');
            if (shell) {
                shell.classList.toggle('can-scroll-left', canL);
                shell.classList.toggle('can-scroll-right', canR);
            }
        };

        el.addEventListener('pointerdown', (e) => {
            if (e.pointerType === 'touch' || e.button !== 0) return;
            if (el.scrollWidth <= el.clientWidth + 2) return;
            isDown = true;
            dragged = false;
            startX = e.clientX;
            startScroll = el.scrollLeft;
            el.classList.add('is-dragging');
        });

        window.addEventListener('pointermove', (e) => {
            if (!isDown) return;
            const dx = e.clientX - startX;
            if (Math.abs(dx) > 4) dragged = true;
            if (dragged) {
                el.scrollLeft = startScroll - dx;
                syncOverflow();
            }
        });

        const endDrag = () => {
            if (!isDown) return;
            isDown = false;
            el.classList.remove('is-dragging');
            if (dragged) {
                el.dataset.justDragged = '1';
                setTimeout(() => { delete el.dataset.justDragged; }, 90);
            }
        };
        window.addEventListener('pointerup', endDrag);
        window.addEventListener('pointercancel', endDrag);

        el.addEventListener('click', (e) => {
            if (el.dataset.justDragged === '1') {
                e.preventDefault();
                e.stopPropagation();
                delete el.dataset.justDragged;
            }
        }, true);

        el.addEventListener('wheel', (e) => {
            if (el.scrollWidth <= el.clientWidth + 2) return;
            if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                const prev = el.scrollLeft;
                el.scrollLeft += e.deltaY;
                if (el.scrollLeft !== prev) {
                    e.preventDefault();
                    syncOverflow();
                }
            }
        }, { passive: false });

        el.addEventListener('scroll', syncOverflow, { passive: true });
        if (window.ResizeObserver) {
            new ResizeObserver(syncOverflow).observe(el);
        }
        el._syncHScroll = syncOverflow;
        requestAnimationFrame(syncOverflow);
    }

    function bindAllHorizontalScrollers(scope) {
        const rootEl = scope || document;
        rootEl.querySelectorAll('.sidebar-menu, .dl-sub-tabs, .compare-table-wrap, .link-cat-tabs').forEach(enableHorizontalDragScroll);
    }

    function renderPage() {
        const d = getLangData(currentLang);
        const ui = getUi(currentLang);
        const sup = CFG.support || { phoneTh: '090-198-6308', phoneEn: '+66 90 198 6308', email: 'support.ci3d@applicadthai.com' };

        document.documentElement.lang = currentLang;
        document.title = d.docTitle || `${CFG.brandName} | CI-3D TOOLS`;

        if (typeof window.syncNavbarLanguage === 'function') {
            window.syncNavbarLanguage(currentLang);
        }

        document.getElementById('backBtnLabel').textContent = ui.back;
        document.getElementById('versionPill').textContent = d.versionPill || '';
        document.getElementById('heroDesc').textContent = d.heroDesc || '';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (ui.nav[key]) el.textContent = ui.nav[key];
        });

        // 1. Details Tab
        const det = d.details;
        const cols = det.compareCols || [];
        const rows = det.compareRows || [];
        const comp = det.competitorCompare || null;
        const compPdf = (det.competitorPdf && det.competitorPdf.url) ? det.competitorPdf : null;
        const supInfo = getSupportInfo(currentLang);
        const phone = supInfo.phone;

        const competitorJumpHtml = compPdf ? `
                    <a href="${escapeHtml(compPdf.url)}" target="_blank" rel="noopener" class="shortcut-chip competitor-pdf-chip">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                        <span>${escapeHtml(compPdf.label || (currentLang === 'en' ? 'Competitor Compare (PDF)' : 'เทียบคู่แข่ง (PDF)'))}</span>
                    </a>` : (comp ? `
                    <a href="#card-competitor-compare" class="shortcut-chip compare-jump-chip" onclick="event.preventDefault(); jumpToSection('card-competitor-compare')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>
                        <span>${escapeHtml(comp.shortcutLabel || (currentLang === 'en' ? 'Market Compare' : 'เทียบคู่แข่ง'))}</span>
                    </a>` : '');

        const competitorCardHtml = comp ? `
            <div id="card-competitor-compare" class="compare-card competitor-compare-card">
                <div class="compare-head">
                    <div class="competitor-head-left">
                        <h3>${escapeHtml(comp.title || '')}</h3>
                        ${comp.subtitle ? `<span class="competitor-subtitle">${escapeHtml(comp.subtitle)}</span>` : ''}
                    </div>
                    ${comp.copyText ? `
                        <button type="button" class="copy-btn" onclick="copyScript(event, 'competitorCopyText')">
                            ${COPY_ICON}
                            <span>${escapeHtml(comp.copyBtnLabel || ui.copyBtn)}</span>
                        </button>
                    ` : ''}
                </div>
                ${Array.isArray(comp.benefitRows) && comp.benefitRows.length ? `
                    ${comp.benefitTitle ? `<div class="competitor-subhead first">${escapeHtml(comp.benefitTitle)}</div>` : ''}
                    <div class="compare-table-wrap">
                        <table class="compare-table competitor-benefit-table">
                            <thead>
                                <tr>
                                    ${(comp.benefitHeaders || []).map(h => `<th>${escapeHtml(h)}</th>`).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                ${comp.benefitRows.map(r => `
                                    <tr class="${r.featured ? 'row-featured' : ''}">
                                        <td>
                                            <div class="competitor-sw-name">
                                                <span>${escapeHtml(r.name)}</span>
                                                ${r.badge ? `<span class="tier-tag">${escapeHtml(r.badge)}</span>` : ''}
                                            </div>
                                        </td>
                                        <td>${escapeHtml(r.benefit)}</td>
                                        <td>${escapeHtml(r.note)}</td>
                                        <td>${escapeHtml(r.bestFor)}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : ''}
                ${Array.isArray(comp.matrixRows) && comp.matrixRows.length ? `
                    ${comp.matrixTitle ? `<div class="competitor-subhead">${escapeHtml(comp.matrixTitle)}</div>` : ''}
                    <div class="compare-table-wrap">
                        <table class="compare-table competitor-matrix-table">
                            <thead>
                                <tr>
                                    <th>${escapeHtml(comp.matrixFeatureCol || (currentLang === 'en' ? 'Capability' : 'ความสามารถสำคัญ'))}</th>
                                    ${(comp.matrixCols || []).map(c => `
                                        <th class="center ${c.featured ? 'col-featured' : ''}">${escapeHtml(c.label)}${c.tag ? `<span class="tier-tag">${escapeHtml(c.tag)}</span>` : ''}</th>
                                    `).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                ${comp.matrixRows.map(r => `
                                    <tr>
                                        <td>${escapeHtml(r.feature)}</td>
                                        ${(r.values || []).map((val, idx) => `
                                            <td class="center ${comp.matrixCols && comp.matrixCols[idx] && comp.matrixCols[idx].featured ? 'col-featured' : ''}">${renderCompareCell(val)}</td>
                                        `).join('')}
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    ${comp.matrixNote ? `<div class="competitor-matrix-note">${escapeHtml(comp.matrixNote)}</div>` : ''}
                ` : ''}
                ${Array.isArray(comp.sellingPoints) && comp.sellingPoints.length ? `
                    <div class="competitor-points-wrap">
                        ${comp.sellingPointsTitle ? `<h4 class="competitor-points-title">${escapeHtml(comp.sellingPointsTitle)}</h4>` : ''}
                        <div class="competitor-points-grid">
                            ${comp.sellingPoints.map(pt => `
                                <div class="competitor-point-card">
                                    <strong>${escapeHtml(pt.title)}</strong>
                                    <p>${escapeHtml(pt.desc)}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
                ${comp.footnote ? `
                    <div class="compare-foot">
                        <span>${escapeHtml(comp.footnote)}</span>
                    </div>
                ` : ''}
            </div>
        ` : '';

        document.getElementById('tab-details').innerHTML = `
            <div class="details-top-bar">
                <h2 class="section-title">${escapeHtml(det.heading || ui.detailsHeading)}</h2>
                <div class="details-quick-actions">
                    <a href="#card-compare" class="shortcut-chip compare-jump-chip" onclick="event.preventDefault(); jumpToSection('card-compare')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
                        <span>${escapeHtml(ui.shortcuts.compare)}</span>
                    </a>
                    ${competitorJumpHtml}
                    <button type="button" class="shortcut-chip mail-chip" id="openEmailShortcutBtn" onclick="openEmailModal()">
                        ${MAIL_ICON}
                        <span class="mail-label-full">${escapeHtml(ui.shortcuts.email)}</span>
                        <span class="mail-label-short">${escapeHtml(ui.shortcuts.emailShort)}</span>
                    </button>
                </div>
            </div>

            <div id="card-summary" class="key-info-card">
                <div class="key-info-head">
                    <h3 class="key-info-title">
                        <span class="key-info-title-icon" aria-hidden="true">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
                        </span>
                        <span>${escapeHtml(det.summaryTitle || ui.summaryTitle)}</span>
                    </h3>
                    <div class="key-info-actions">
                        <button type="button" class="sales-glass-btn" id="openSalesGlassBtn" onclick="openGlassModal()">
                            ${SPARK_ICON}
                            <span>${escapeHtml(ui.salesBtnLabel)}</span>
                        </button>
                        <button type="button" class="copy-btn" onclick="copyScript(event, 'summaryCopyText')">
                            ${COPY_ICON}
                            <span>${escapeHtml(ui.copyBtn)}</span>
                        </button>
                    </div>
                </div>
                <div class="key-info-grid">
                    ${(det.summaryItems || []).map(item => `
                        <div class="key-info-cell">
                            <span class="key-info-label">${escapeHtml(item.label)}</span>
                            <span class="key-info-value">${escapeHtml(item.value)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div id="card-compare" class="compare-card">
                <div class="compare-head">
                    <h3>${escapeHtml(det.compareTitle)}</h3>
                </div>
                <div class="compare-table-wrap">
                    <table class="compare-table">
                        <thead>
                            <tr>
                                <th>${escapeHtml(det.compareFeatureCol || (currentLang === 'en' ? 'Capability' : 'รายการเปรียบเทียบ'))}</th>
                                ${cols.map(c => `
                                    <th class="center ${c.featured ? 'col-featured' : ''}">${escapeHtml(c.label)}${c.tag ? `<span class="tier-tag">${escapeHtml(c.tag)}</span>` : ''}</th>
                                `).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${rows.map(r => `
                                <tr>
                                    <td>${escapeHtml(r.feature)}</td>
                                    ${(r.values || []).map((val, idx) => `
                                        <td class="center ${cols[idx] && cols[idx].featured ? 'col-featured' : ''}">${renderCompareCell(val)}</td>
                                    `).join('')}
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
                <div class="compare-foot">
                    <span>${escapeHtml(det.compareRefLabel || '')}</span>
                    <a href="${escapeHtml(det.compareRefUrl || CFG.officialUrl)}" target="_blank" rel="noopener">${escapeHtml(det.compareRefLinkText || (currentLang === 'en' ? 'View Official Site' : 'ดูข้อมูลทางการ'))} ↗</a>
                </div>
            </div>

            ${competitorCardHtml}

            <div id="card-support" class="support-strip">
                <div>
                    <strong>${escapeHtml(supInfo.stripLabel)}:</strong>
                    <span>${escapeHtml(phone)}</span> ·
                    <a href="mailto:${escapeHtml(supInfo.email)}" style="color: var(--accent-color); text-decoration: none;">${escapeHtml(supInfo.email)}</a>
                </div>
                <div class="support-links">
                    <a href="https://www.youtube.com/@BIMinfo/featured" target="_blank" rel="noopener">YouTube</a>
                    <a href="https://www.facebook.com/ArchiCADBIMforConstruction" target="_blank" rel="noopener">Facebook</a>
                    <a href="https://www.tiktok.com/@bim.karnchang" target="_blank" rel="noopener">TikTok</a>
                </div>
            </div>
        `;

        // 2-5. Unified Option 1 Layout (Segmented Sub-Tabs + Colored Group Headers + White-Framed Logos)
        const cntInstall = renderGroupedTabSection('install', 'tab-install', d.install, ui.nav.navInstall, ui.downloadBtnLabel, ui.copyLinkBtn);
        const cntTrial = renderGroupedTabSection('trial', 'tab-trial', d.trial, ui.nav.navTrial, ui.downloadBtnLabel, ui.copyLinkBtn);
        const cntDocs = renderGroupedTabSection('docs', 'tab-docs', d.docs, ui.nav.navDocs, ui.downloadBtnLabel, ui.copyLinkBtn);
        const cntSales = renderGroupedTabSection('sales', 'tab-sales', d.sales, ui.nav.navSales, ui.downloadBtnLabel, ui.copyLinkBtn);
        bindAllHorizontalScrollers(document);

        // 6. FAQ Tab
        const faq = d.faq || { heading: ui.nav.navFaq, filterPlaceholder: '', items: [] };
        document.getElementById('tab-faq').innerHTML = `
            <div class="section-header-flex">
                <h2 class="section-title">${escapeHtml(faq.heading)}</h2>
                <input type="text" class="quick-filter" id="filterFaq" placeholder="${escapeHtml(faq.filterPlaceholder || (currentLang === 'en' ? 'Search FAQ...' : 'ค้นหาคำถาม...'))}" onkeyup="filterItems('tab-faq', 'filterFaq')">
            </div>
            <div class="faq-list">
                ${(faq.items || []).map(f => `
                    <details>
                        <summary>${escapeHtml(f.q)}</summary>
                        <p>${escapeHtml(f.a)}</p>
                    </details>
                `).join('')}
            </div>
        `;

        // Update sidebar counts
        document.getElementById('countInstall').textContent = cntInstall;
        document.getElementById('countTrial').textContent = cntTrial;
        document.getElementById('countDocs').textContent = cntDocs;
        document.getElementById('countSales').textContent = cntSales;
        document.getElementById('countFaq').textContent = (faq.items || []).length;

        syncEmailModalLabels();
        if (document.getElementById('liquidGlassModal')?.classList.contains('open')) {
            renderGlassModal();
        }
        if (document.getElementById('emailModalBackdrop')?.classList.contains('open')) {
            renderTemplateButtons();
            renderPageLinksSelector();
            updateDateFormattedHint();
            rebuildEmailDraft(true);
        }
    }

    function setLanguage(lang) {
        const next = lang === 'en' ? 'en' : 'th';
        currentLang = next;
        localStorage.setItem('ci3d_lang', next);
        localStorage.setItem('ci3d_archicad_lang', next);
        renderPage();
    }

    // Toast & Copy
    function showToast(msg) {
        const toast = document.getElementById('copyToast');
        document.getElementById('toastText').textContent = msg;
        toast.classList.add('show');
        clearTimeout(window.__toastTimer);
        window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
    }

    function writeTextSafe(text, toastMsg) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => fallbackCopy(text, toastMsg));
        } else {
            fallbackCopy(text, toastMsg);
        }
    }

    function fallbackCopy(text, toastMsg) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(toastMsg);
    }

    function copyToClipboard(event, textToCopy) {
        event.preventDefault();
        event.stopPropagation();
        writeTextSafe(textToCopy, getUi(currentLang).toastCopied);
    }

    function copyScript(event, key) {
        event.preventDefault();
        event.stopPropagation();
        const d = getLangData(currentLang);
        const text = (key === 'salesCopyText' ? d.glass?.salesCopyText : (key === 'competitorCopyText' ? d.details?.competitorCompare?.copyText : d.details?.[key])) || '';
        if (text) writeTextSafe(text, getUi(currentLang).toastScriptCopied);
    }

    function filterItems(sectionId, inputId) {
        const filter = (document.getElementById(inputId)?.value || '').toLowerCase().trim();
        const section = document.getElementById(sectionId);
        if (!section) return;
        section.querySelectorAll('.app-card, .row-card').forEach(el => {
            el.style.display = el.innerText.toLowerCase().indexOf(filter) > -1 ? 'flex' : 'none';
        });
        section.querySelectorAll('details').forEach(el => {
            el.style.display = el.innerText.toLowerCase().indexOf(filter) > -1 ? 'block' : 'none';
        });
    }

    // =========================================
    // MODERN INTERACTIVE CALENDAR & TIME PICKER
    // =========================================
    function toIsoDate(d) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    }

    function getOffsetIsoDate(daysOffset) {
        const d = new Date();
        d.setDate(d.getDate() + daysOffset);
        return toIsoDate(d);
    }

    function getTomorrowIsoDate() {
        return getOffsetIsoDate(1);
    }

    function parseIsoDateLocal(iso) {
        const parts = String(iso || getTomorrowIsoDate()).split('-').map(Number);
        return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
    }

    function formatCompactDate(isoDate, lang) {
        const dt = parseIsoDateLocal(isoDate);
        if (lang === 'en') {
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            return `${days[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`;
        }
        const thDays = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
        const thMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
        return `${thDays[dt.getDay()]} ${dt.getDate()} ${thMonths[dt.getMonth()]} ${dt.getFullYear() + 543}`;
    }

    function formatAppointmentDate(isoDate, timeStr, lang) {
        const dt = parseIsoDateLocal(isoDate || getTomorrowIsoDate());
        const timeVal = timeStr || '14:00';
        if (lang === 'en') {
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
            return `${days[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()} at ${timeVal}`;
        }
        const thDays = ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'];
        const thMonths = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
        return `${thDays[dt.getDay()]}ที่ ${dt.getDate()} ${thMonths[dt.getMonth()]} ${dt.getFullYear() + 543} เวลา ${timeVal} น.`;
    }

    function updateDateFormattedHint() {
        const iso = document.getElementById('emailDatePicker')?.value || getTomorrowIsoDate();
        const tm = document.getElementById('emailTimePicker')?.value || '14:00';
        const formatted = formatAppointmentDate(iso, tm, currentLang);
        const dispDate = document.getElementById('dtDisplayDate');
        const dispTime = document.getElementById('dtDisplayTime');
        if (dispDate) dispDate.textContent = formatCompactDate(iso, currentLang);
        if (dispTime) dispTime.textContent = currentLang === 'en' ? tm : `${tm} น.`;
        return formatted;
    }

    function renderDateTimePopover() {
        const pop = document.getElementById('dtPopover');
        if (!pop) return;
        const selectedIso = document.getElementById('emailDatePicker')?.value || getTomorrowIsoDate();
        const selectedTime = document.getElementById('emailTimePicker')?.value || '14:00';
        const todayIso = toIsoDate(new Date());
        const isEn = currentLang === 'en';

        const presets = [
            { iso: getOffsetIsoDate(1), label: isEn ? 'Tomorrow' : 'พรุ่งนี้' },
            { iso: getOffsetIsoDate(2), label: isEn ? '+2 Days' : 'มะรืนนี้' },
            { iso: getOffsetIsoDate(7), label: isEn ? 'Next Week' : 'สัปดาห์หน้า' }
        ];
        const monthNames = isEn
            ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
            : ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
        const weekdayNames = isEn
            ? ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
            : ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
        const displayYear = isEn ? dtViewYear : dtViewYear + 543;

        const firstOfMonth = new Date(dtViewYear, dtViewMonth, 1);
        const startOffset = firstOfMonth.getDay();
        const daysInMonth = new Date(dtViewYear, dtViewMonth + 1, 0).getDate();
        const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
        const gridStart = new Date(dtViewYear, dtViewMonth, 1 - startOffset);
        const dayBtns = [];
        for (let i = 0; i < totalCells; i++) {
            const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
            const cellIso = toIsoDate(cellDate);
            const cls = ['dt-day-btn', cellDate.getMonth() !== dtViewMonth ? 'other-month' : '', cellIso === todayIso ? 'today' : '', cellIso === selectedIso ? 'selected' : ''].filter(Boolean).join(' ');
            dayBtns.push(`<button type="button" class="${cls}" onclick="selectCalDay('${cellIso}')">${cellDate.getDate()}</button>`);
        }

        pop.innerHTML = `
            <div class="dt-quick-row">
                ${presets.map(p => `<button type="button" class="dt-quick-chip ${selectedIso === p.iso ? 'active' : ''}" onclick="selectCalDay('${p.iso}')">${escapeHtml(p.label)}</button>`).join('')}
            </div>
            <div class="dt-cal-head">
                <button type="button" class="dt-cal-nav" onclick="shiftCalMonth(-1)" aria-label="Previous month">&#8249;</button>
                <span class="dt-cal-month">${escapeHtml(monthNames[dtViewMonth])} ${displayYear}</span>
                <button type="button" class="dt-cal-nav" onclick="shiftCalMonth(1)" aria-label="Next month">&#8250;</button>
            </div>
            <div class="dt-weekdays">
                ${weekdayNames.map(w => `<span class="dt-weekday">${w}</span>`).join('')}
            </div>
            <div class="dt-days-grid">${dayBtns.join('')}</div>
            <div class="dt-time-section">
                <div class="dt-time-head">
                    <span class="dt-time-label">${isEn ? 'Select Time' : 'เลือกเวลานัดหมาย'}</span>
                    <input type="time" class="dt-custom-time" value="${escapeHtml(selectedTime)}" onchange="handleCustomTimeInput(this.value)">
                </div>
                <div class="dt-time-slots">
                    ${DT_TIME_SLOTS.map(slot => `<button type="button" class="dt-slot-btn ${selectedTime === slot ? 'active' : ''}" onclick="selectTimeSlot('${slot}')">${slot}</button>`).join('')}
                </div>
            </div>
            <div class="dt-pop-foot">
                <button type="button" class="dt-done-btn" onclick="closeDateTimePopover()">${isEn ? 'Done' : 'ตกลง'}</button>
            </div>
        `;
    }

    function toggleDateTimePopover(event) {
        if (event) event.stopPropagation();
        if (dtPopoverOpen) {
            closeDateTimePopover();
        } else {
            const sel = parseIsoDateLocal(document.getElementById('emailDatePicker')?.value || getTomorrowIsoDate());
            dtViewYear = sel.getFullYear();
            dtViewMonth = sel.getMonth();
            renderDateTimePopover();
            dtPopoverOpen = true;
            document.getElementById('dtPopover')?.classList.add('open');
            const trig = document.getElementById('dtPickerTrigger');
            if (trig) { trig.classList.add('open'); trig.setAttribute('aria-expanded', 'true'); }
        }
    }

    function closeDateTimePopover() {
        dtPopoverOpen = false;
        document.getElementById('dtPopover')?.classList.remove('open');
        const trig = document.getElementById('dtPickerTrigger');
        if (trig) { trig.classList.remove('open'); trig.setAttribute('aria-expanded', 'false'); }
    }

    function shiftCalMonth(delta) {
        dtViewMonth += delta;
        if (dtViewMonth < 0) { dtViewMonth = 11; dtViewYear--; }
        if (dtViewMonth > 11) { dtViewMonth = 0; dtViewYear++; }
        renderDateTimePopover();
    }

    function selectCalDay(iso) {
        const inp = document.getElementById('emailDatePicker');
        if (inp) inp.value = iso;
        const d = parseIsoDateLocal(iso);
        dtViewYear = d.getFullYear();
        dtViewMonth = d.getMonth();
        updateDateFormattedHint();
        rebuildEmailDraft(false);
        renderDateTimePopover();
    }

    function selectTimeSlot(slot) {
        const inp = document.getElementById('emailTimePicker');
        if (inp) inp.value = slot;
        updateDateFormattedHint();
        rebuildEmailDraft(false);
        renderDateTimePopover();
    }

    function handleCustomTimeInput(val) {
        if (!val) return;
        const inp = document.getElementById('emailTimePicker');
        if (inp) inp.value = val;
        updateDateFormattedHint();
        rebuildEmailDraft(false);
        renderDateTimePopover();
    }

    // =========================================
    // PAGE LINKS CATALOG
    // =========================================
    function getAllPageLinks(lang) {
        const d = getLangData(lang);
        const list = [];
        const pushTab = (tabObj, cat, useGroupIdx) => {
            const groups = normalizeGroups(tabObj, cat, 'blue');
            let flatIdx = 0;
            groups.forEach((g, gi) => {
                (g.items || []).forEach((item, ii) => {
                    const baseId = useGroupIdx ? `${cat}_${gi}_${ii}` : `${cat}_${flatIdx}`;
                    const shareUrl1 = resolveShareUrl(item.url);
                    const shareUrl2 = item.url2 ? resolveShareUrl(item.url2) : '';
                    if (item.url2 && item.btn2Primary) {
                        list.push({ id: `${baseId}_2`, cat, label: `${item.title} (${item.btnLabel2})`, url: shareUrl2 });
                        list.push({ id: baseId, cat, label: `${item.title} (${item.btnLabel})`, url: shareUrl1 });
                    } else {
                        list.push({ id: baseId, cat, label: item.url2 ? `${item.title} (${item.btnLabel})` : item.title, url: shareUrl1 });
                        if (item.url2) {
                            list.push({ id: `${baseId}_2`, cat, label: `${item.title} (${item.btnLabel2})`, url: shareUrl2 });
                        }
                    }
                    flatIdx++;
                });
            });
        };
        pushTab(d.install, 'install', true);
        pushTab(d.trial, 'trial', false);
        pushTab(d.docs, 'docs', false);
        pushTab(d.sales, 'sales', false);
        return list;
    }

    function getSelectedPageLinks() {
        return getAllPageLinks(currentLang).filter(item => selectedPageLinkIds.has(item.id));
    }

    function applyPresetLinksForTemplate(tplId) {
        selectedPageLinkIds.clear();
        const all = getAllPageLinks(currentLang);
        const allIds = new Set(all.map(x => x.id));
        const custom = CFG.presetLinks && CFG.presetLinks[tplId];
        if (Array.isArray(custom) && custom.length) {
            custom.forEach(id => { if (allIds.has(id)) selectedPageLinkIds.add(id); });
            return;
        }
        const pick = (cat, limit) => all.filter(x => x.cat === cat).slice(0, limit).forEach(x => selectedPageLinkIds.add(x.id));
        if (tplId === 'overview') { pick('sales', 2); pick('trial', 1); }
        else if (tplId === 'demo') { pick('sales', 1); pick('trial', 1); }
        else if (tplId === 'install') { pick('install', 2); pick('docs', 2); }
        else { pick('sales', 2); }
    }

    function renderPageLinksSelector() {
        const em = getUi(currentLang).email;
        const cats = [
            { id: 'all', label: em.catAll },
            { id: 'install', label: em.catInstall },
            { id: 'trial', label: em.catTrial },
            { id: 'docs', label: em.catDocs },
            { id: 'sales', label: em.catSales }
        ];
        document.getElementById('linkCatTabs').innerHTML = cats.map(c => `
            <button type="button" class="link-cat-btn ${activeLinkCategory === c.id ? 'active' : ''}" onclick="setLinkCategory('${c.id}')">${escapeHtml(c.label)}</button>
        `).join('');

        const allLinks = getAllPageLinks(currentLang);
        const visible = activeLinkCategory === 'all' ? allLinks : allLinks.filter(l => l.cat === activeLinkCategory);
        document.getElementById('pageLinkChips').innerHTML = visible.map(item => `
            <button type="button" class="page-link-chip ${selectedPageLinkIds.has(item.id) ? 'selected' : ''}" onclick="togglePageLink('${escapeAttr(item.id)}')" title="${escapeHtml(item.url)}">
                <span class="chip-tick">✓</span>
                <span>${escapeHtml(item.label)}</span>
            </button>
        `).join('');
        document.getElementById('selectedLinksCount').textContent = selectedPageLinkIds.size;
    }

    function setLinkCategory(cat) {
        const body = document.querySelector('.email-modal-body');
        const prevTop = body ? body.scrollTop : 0;
        activeLinkCategory = cat;
        renderPageLinksSelector();
        if (body) body.scrollTop = prevTop;
    }
    function togglePageLink(id) {
        if (selectedPageLinkIds.has(id)) selectedPageLinkIds.delete(id);
        else selectedPageLinkIds.add(id);
        renderPageLinksSelector();
        rebuildEmailDraft(false);
    }
    function clearSelectedPageLinks() {
        selectedPageLinkIds.clear();
        renderPageLinksSelector();
        rebuildEmailDraft(false);
    }

    // =========================================
    // DYNAMIC OVERVIEW BANNER CARD (FOR .EML INLINE CID)
    // =========================================
    function generateProductSummaryCardDataUrl() {
        const canvas = document.createElement('canvas');
        canvas.width = 1200;
        canvas.height = 675;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createLinearGradient(0, 0, 1200, 675);
        grad.addColorStop(0, '#0f172a');
        grad.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 1200, 675);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
        ctx.beginPath();
        ctx.arc(1050, 120, 260, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(64, 58, 250, 38);
        ctx.fillStyle = '#93c5fd';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('APPLICAD | CI-3D TOOLS', 84, 83);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText(CFG.brandName, 64, 168);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '23px sans-serif';
        const banner = CFG.summaryBanner || {};
        ctx.fillText(banner.subtitle || `${CFG.brandName} : Official AEC Solution`, 64, 210);

        const tiers = (banner.tiers && banner.tiers.length) ? banner.tiers.slice(0, 4) : [
            { name: CFG.brandName, tag: 'Official Solution', pts: ['Official License', 'Thai Support & Training', 'Team Workflows'], hl: true }
        ];
        const count = tiers.length;
        const gap = 20;
        const totalW = 1072;
        const w = Math.floor((totalW - gap * (count - 1)) / count);
        const y = 258;
        const h = 300;

        tiers.forEach((t, idx) => {
            const x = 64 + idx * (w + gap);
            ctx.fillStyle = t.hl ? 'rgba(37, 99, 235, 0.34)' : 'rgba(255, 255, 255, 0.08)';
            ctx.fillRect(x, y, w, h);
            ctx.strokeStyle = t.hl ? '#60a5fa' : 'rgba(255, 255, 255, 0.18)';
            ctx.lineWidth = t.hl ? 3 : 1.5;
            ctx.strokeRect(x, y, w, h);

            ctx.fillStyle = '#ffffff';
            ctx.font = count >= 4 ? 'bold 20px sans-serif' : 'bold 23px sans-serif';
            ctx.fillText(t.name, x + 18, y + 44, w - 36);

            ctx.fillStyle = t.hl ? '#38bdf8' : '#94a3b8';
            ctx.font = 'bold 15px sans-serif';
            ctx.fillText(t.tag || '', x + 18, y + 72, w - 36);

            ctx.fillStyle = '#e2e8f0';
            ctx.font = count >= 4 ? '15.5px sans-serif' : '17.5px sans-serif';
            (t.pts || []).slice(0, 4).forEach((p, pi) => {
                ctx.fillText('✓  ' + p, x + 18, y + 120 + pi * 38, w - 36);
            });
        });

        ctx.fillStyle = '#94a3b8';
        ctx.font = '18px sans-serif';
        const supBanner = getSupportInfo('th');
        ctx.fillText(`AppliCAD Public Company Limited  |  Tel: ${supBanner.phoneTh}  |  ${supBanner.email}`, 64, 622);
        return canvas.toDataURL('image/png');
    }

    function initDefaultAttachments() {
        if (emailAttachments.length > 0) return;
        const safeId = (CFG.id || 'product').replace(/[^a-z0-9_-]/gi, '');
        const summaryDataUrl = generateProductSummaryCardDataUrl();
        emailAttachments = [
            {
                id: 'att_summary_card',
                cid: `${safeId}-overview-card@ci3d`,
                name: `${CFG.brandName.replace(/\s+/g, '-')}-Overview-Card.png`,
                sub: `ภาพสรุป ${CFG.brandName} (แสดงในเนื้อหาเมล)`,
                mime: 'image/png',
                dataUrl: summaryDataUrl,
                selected: true,
                isImage: true,
                inlineEligible: true
            }
        ];
        (CFG.extraAttachments || []).forEach(att => {
            emailAttachments.push(Object.assign({ selected: false, isImage: true }, att));
        });
    }

    // =========================================
    // EMAIL COMPOSER: TEMPLATES & OUTLOOK TH SARABUN NEW 15PT
    // =========================================
    function renderTemplateButtons() {
        const em = getUi(currentLang).email;
        document.getElementById('emailTemplateGrid').innerHTML = em.templates.map(t => `
            <button type="button" class="tpl-btn ${activeEmailTemplate === t.id ? 'active' : ''}" onclick="selectEmailTemplate('${t.id}')">
                <span class="tpl-btn-title">${escapeHtml(t.title)}</span>
            </button>
        `).join('');

        const locGroup = document.getElementById('demoLocationGroup');
        if (locGroup) {
            locGroup.style.display = activeEmailTemplate === 'demo' ? 'flex' : 'none';
        }
    }

    function selectEmailTemplate(tplId) {
        if (tplId === activeEmailTemplate) return;
        if (isManualBodyEdit) {
            if (!window.confirm(getUi(currentLang).email.confirmDiscardManual)) return;
        }
        activeEmailTemplate = tplId;
        isManualBodyEdit = false;
        updateManualEditBanner();
        applyPresetLinksForTemplate(tplId);

        const summaryAtt = emailAttachments.find(a => a.id === 'att_summary_card');
        if (summaryAtt) {
            summaryAtt.selected = (tplId === 'overview' || tplId === 'demo');
        }

        renderTemplateButtons();
        renderPageLinksSelector();
        renderAttachmentsGrid();
        updateDateFormattedHint();
        rebuildEmailDraft(true);
    }

    function updateManualEditBanner() {
        const bar = document.getElementById('manualEditBar');
        if (bar) bar.classList.toggle('show', isManualBodyEdit);
    }

    function resetManualEditToTemplate() {
        isManualBodyEdit = false;
        updateManualEditBanner();
        rebuildEmailDraft(false);
    }

    function setEmailViewMode(mode) {
        emailViewMode = mode === 'edit' ? 'edit' : 'preview';
        document.getElementById('btnModePreview').classList.toggle('active', emailViewMode === 'preview');
        document.getElementById('btnModeEdit').classList.toggle('active', emailViewMode === 'edit');
        document.getElementById('emailHtmlPreview').style.display = emailViewMode === 'preview' ? 'block' : 'none';
        document.getElementById('emailBody').style.display = emailViewMode === 'edit' ? 'block' : 'none';
        if (emailViewMode === 'preview') updateHtmlPreviewBox();
    }

    function handleManualBodyEdit() {
        isManualBodyEdit = true;
        updateManualEditBanner();
        updateHtmlPreviewBox();
    }

    function sanitizeClientName(raw, lang, fallback) {
        const clean = String(raw || '').trim();
        if (!clean) return fallback;
        if (lang === 'en') return clean.replace(/^khun\s+/i, '').trim() || fallback;
        return clean.replace(/^คุณ\s*/g, '').trim() || fallback;
    }

    function sanitizeCompanyName(raw, lang) {
        const clean = String(raw || '').trim();
        if (!clean) return '';
        if (lang === 'en') return clean;
        return /^(บริษัท|บจก\.|บมจ\.|หจก\.)/.test(clean) ? clean : `บริษัท ${clean}`;
    }

    function getEmailFormValues() {
        const em = getUi(currentLang).email;
        const rawClient = document.getElementById('emailClientName').value;
        const rawCompany = document.getElementById('emailClientCompany').value;
        const rawSender = document.getElementById('emailSenderName').value.trim();
        const rawLoc = (document.getElementById('emailDemoLocation')?.value || '').trim();
        return {
            clientName: sanitizeClientName(rawClient, currentLang, em.defaultClientName),
            companyLine: sanitizeCompanyName(rawCompany, currentLang),
            sender: rawSender || em.defaultSenderName,
            hasCustomSender: Boolean(rawSender),
            location: rawLoc,
            dateStr: updateDateFormattedHint(),
            links: getSelectedPageLinks()
        };
    }

    function buildTemplateSubject(tplId, lang) {
        const d = getLangData(lang);
        if (d.email?.subjects && d.email.subjects[tplId]) return d.email.subjects[tplId];
        if (lang === 'en') {
            if (tplId === 'overview') return `${CFG.brandName} : Product Overview & Key Features | AppliCAD`;
            if (tplId === 'demo') return `Demo Confirmation : ${CFG.brandName} | AppliCAD Public Company Limited`;
            if (tplId === 'install') return `${CFG.brandName} Download Links & Setup Guides : CI-3D Support`;
            return `${CFG.brandName} Edition & Plan Comparison : AppliCAD`;
        }
        if (tplId === 'overview') return `แจ้งข้อมูลเพิ่มเติมโปรแกรม ${CFG.brandName} พร้อมจุดเด่นและเอกสารแนบ : AppliCAD`;
        if (tplId === 'demo') return `ยืนยันนัดหมายเข้าพบเพื่อ Demo การใช้งาน ${CFG.brandName} : บมจ. แอพพลิแคด`;
        if (tplId === 'install') return `ส่งลิงก์ดาวน์โหลดโปรแกรม ${CFG.brandName} และคู่มือขั้นตอนการติดตั้ง : CI-3D Support`;
        return `สรุปตารางเปรียบเทียบรุ่น ${CFG.brandName} : บมจ. แอพพลิแคด`;
    }

    function buildLinksPlainBlock(links, lang) {
        if (!links || links.length === 0) return '';
        const title = lang === 'en' ? 'Attached Reference & Download Links :' : 'ลิงก์ดาวน์โหลดและเอกสารที่แนบมา :';
        return '\n\n' + title + '\n' + links.map(l => `• ${l.label} : ${l.url}`).join('\n');
    }

    function buildLinksHtmlBlock(links, lang) {
        if (!links || links.length === 0) return '';
        const title = lang === 'en' ? 'Attached Reference & Download Links' : 'ลิงก์ดาวน์โหลดและเอกสารประกอบ';
        return `
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14pt;border:1px solid #dbe3ee;border-radius:6pt;background-color:#f8fafc;">
                <tr>
                    <td style="padding:10pt 14pt;${OUTLOOK_BODY_STYLE}">
                        <div style="${OUTLOOK_H2_STYLE}">${escapeHtml(title)} :</div>
                        <ul style="margin:0;padding-left:18pt;${OUTLOOK_BODY_STYLE}">
                            ${links.map(l => `
                                <li style="${OUTLOOK_LI_STYLE}">
                                    <strong style="${OUTLOOK_MSO_FONT}font-size:15pt;">${escapeHtml(l.label)}</strong> :
                                    <a href="${escapeHtml(l.url)}" target="_blank" style="${OUTLOOK_LINK_STYLE}">${escapeHtml(l.url)}</a>
                                </li>
                            `).join('')}
                        </ul>
                    </td>
                </tr>
            </table>
        `;
    }

    function buildSignatureHtml(sender, lang) {
        const supInfo = getSupportInfo(lang);
        if (lang === 'en') {
            return `
                <div style="${OUTLOOK_SIG_STYLE}">
                    Best regards,<br>
                    <strong style="color:#0f172a;${OUTLOOK_MSO_FONT}font-size:15pt;">${escapeHtml(sender)}</strong><br>
                    AppliCAD Public Company Limited | ${escapeHtml(supInfo.teamName)}<br>
                    Tel : ${escapeHtml(supInfo.phone)} | Email : ${escapeHtml(supInfo.email)}
                </div>
            `;
        }
        return `
            <div style="${OUTLOOK_SIG_STYLE}">
                ขอแสดงความนับถือ<br>
                <strong style="color:#0f172a;${OUTLOOK_MSO_FONT}font-size:15pt;">${escapeHtml(sender)}</strong><br>
                บริษัท แอพพลิแคด จำกัด (มหาชน) | ${escapeHtml(supInfo.teamName)}<br>
                โทร. ${escapeHtml(supInfo.phone)} | อีเมล ${escapeHtml(supInfo.email)}
            </div>
        `;
    }

    function buildTemplatePlainText(tplId, lang, v, includeLinks) {
        const d = getLangData(lang);
        const em = d.email || {};
        const supInfo = getSupportInfo(lang);
        const linksBlock = includeLinks ? buildLinksPlainBlock(v.links, lang) : '';
        const greetLines = (lang === 'en')
            ? (v.companyLine ? [`Dear Khun ${v.clientName},`, v.companyLine] : [`Dear Khun ${v.clientName},`])
            : (v.companyLine ? [`เรียน คุณ${v.clientName}`, v.companyLine] : [`เรียน คุณ${v.clientName}`]);

        if (tplId === 'overview') {
            const hlLines = (em.overviewHighlights || []).map(h => `• ${h.title} : ${h.desc}`);
            const featLines = (em.overviewFeatures || []).map(f => `• ${f}`);
            if (lang === 'en') {
                return [
                    ...greetLines, '',
                    `I would like to share additional details on ${CFG.brandName} along with supporting documents for your review.`, '',
                    em.overviewHeadline || CFG.brandName,
                    em.overviewIntro || d.heroDesc || '', '',
                    ...hlLines, '',
                    em.overviewFeaturesTitle || `Key Capabilities Included in ${CFG.brandName} :`,
                    ...featLines
                ].join('\n') + linksBlock + `\n\nBest regards,\n${v.sender}\nAppliCAD Public Company Limited | Tel : ${supInfo.phone}`;
            }
            return [
                ...greetLines, '',
                `ขออนุญาตแจ้งข้อมูลเพิ่มเติมเกี่ยวกับ ${CFG.brandName} พร้อมเอกสารแนบเพื่อประกอบการพิจารณาค่ะ`, '',
                em.overviewHeadline || CFG.brandName,
                em.overviewIntro || d.heroDesc || '', '',
                ...hlLines, '',
                em.overviewFeaturesTitle || `Feature ที่รวมอยู่ใน ${CFG.brandName} มีดังนี้ :`,
                ...featLines
            ].join('\n') + linksBlock + `\n\nขอแสดงความนับถือ\n${v.sender}\nบริษัท แอพพลิแคด จำกัด (มหาชน) | โทร. ${supInfo.phone}`;
        }

        if (tplId === 'demo') {
            if (lang === 'en') {
                const locLine = v.location ? `Venue / Meeting Link : ${v.location}` : '';
                return [
                    ...greetLines, '',
                    `On behalf of AppliCAD Public Company Limited, this email confirms our live demo session covering ${CFG.brandName} on ${v.dateStr}.`,
                    ...(locLine ? [locLine] : []), '',
                    em.demoSummary || 'AppliCAD has delivered AEC design and construction solutions for over 30 years across 10,000+ organizations in Thailand, supported by 100+ local engineers for installation, training, and technical support.'
                ].join('\n') + linksBlock + `\n\nBest regards,\n${v.sender}\nAppliCAD Public Company Limited | Tel : ${supInfo.phone}`;
            }
            const introLead = v.hasCustomSender
                ? `ทางทีมงาน (${v.sender}) จากบริษัท แอพพลิแคด จำกัด (มหาชน)`
                : 'ทางบริษัท แอพพลิแคด จำกัด (มหาชน)';
            const locLine = v.location ? `สถานที่ / ลิงก์ประชุม : ${v.location}` : '';
            return [
                ...greetLines, '',
                `${introLead} ขอส่งอีเมลนี้เพื่อยืนยันการนัดหมายเข้าพบเพื่อ Demo ภาพรวมการใช้งาน ${CFG.brandName} ใน${v.dateStr} พร้อมแนบรายละเอียดผลิตภัณฑ์มาเพื่อประกอบการพิจารณาล่วงหน้าค่ะ`,
                ...(locLine ? [locLine] : []), '',
                em.demoSummary || 'AppliCAD ให้บริการซอฟต์แวร์ด้านการออกแบบและงานก่อสร้างมากว่า 30 ปี ดูแลลูกค้ากว่า 10,000 ราย พร้อมทีมวิศวกรกว่า 100 คนดูแลตั้งแต่การติดตั้ง อบรมการใช้งาน ไปจนถึงซัพพอร์ตภาษาไทยค่ะ'
            ].join('\n') + linksBlock + `\n\nขอแสดงความนับถือ\n${v.sender}\nบริษัท แอพพลิแคด จำกัด (มหาชน) | โทร. ${supInfo.phone}`;
        }

        if (tplId === 'install') {
            const steps = (em.installSteps || []).map((s, i) => `${i + 1}. ${s.title} : ${s.desc}`);
            if (lang === 'en') {
                return [
                    ...greetLines, '',
                    em.installIntro || `Please find below the ${CFG.brandName} download links and setup guides for your workstation :`, '',
                    em.installStepsHeading || 'Recommended Setup Steps :',
                    ...steps, '',
                    em.installFooter || `If you need assistance during setup, please reach out to our ${supInfo.teamName} anytime.`
                ].join('\n') + linksBlock + `\n\nBest regards,\n${v.sender}\n${supInfo.teamName} | Tel : ${supInfo.phone}`;
            }
            return [
                ...greetLines, '',
                em.installIntro || `ขอส่งลิงก์ดาวน์โหลดตัวติดตั้งโปรแกรม ${CFG.brandName} พร้อมคู่มือขั้นตอนการติดตั้งและจัดการสิทธิ์การใช้งานดังนี้ค่ะ`, '',
                em.installStepsHeading || 'ขั้นตอนการติดตั้งเบื้องต้น :',
                ...steps, '',
                em.installFooter || `หากติดขัดขั้นตอนใดระหว่างการติดตั้ง สามารถติดต่อ${supInfo.teamName} ได้ทันทีค่ะ`
            ].join('\n') + linksBlock + `\n\nขอแสดงความนับถือ\n${v.sender}\n${supInfo.teamName} | โทร. ${supInfo.phone}`;
        }

        // compare
        const cmpTxt = d.details?.compareCopyText || '';
        if (lang === 'en') {
            return [...greetLines, '', cmpTxt].join('\n') + linksBlock + `\n\nBest regards,\n${v.sender}\nAppliCAD Public Company Limited | Tel : ${supInfo.phone}`;
        }
        return [...greetLines, '', cmpTxt].join('\n') + linksBlock + `\n\nขอแสดงความนับถือ\n${v.sender}\nบริษัท แอพพลิแคด จำกัด (มหาชน) | โทร. ${supInfo.phone}`;
    }

    function convertPlainToStyledHtml(rawText, bannerImgSrc, links, lang) {
        const lines = String(rawText || '').split(/\r?\n/);
        let html = '';
        let inList = false;
        const closeList = () => { if (inList) { html += '</ul>'; inList = false; } };

        lines.forEach((rawLine) => {
            const line = rawLine.trim();
            if (!line) {
                closeList();
                html += `<div style="height:6pt;${OUTLOOK_BODY_STYLE}">&nbsp;</div>`;
                return;
            }
            const linkified = escapeHtml(line).replace(/(https?:\/\/[^\s<]+)/g, `<a href="$1" target="_blank" style="${OUTLOOK_LINK_STYLE}">$1</a>`);
            if (/^[•\-]\s+/.test(line)) {
                if (!inList) { html += `<ul style="margin:4pt 0 8pt 0;padding-left:18pt;${OUTLOOK_BODY_STYLE}">`; inList = true; }
                html += `<li style="${OUTLOOK_LI_STYLE}">${linkified.replace(/^[•\-]\s+/, '')}</li>`;
            } else {
                closeList();
                html += `<p style="${OUTLOOK_P_STYLE}">${linkified}</p>`;
            }
        });
        closeList();

        const bannerHtml = bannerImgSrc
            ? `<div style="margin:12pt 0;"><img src="${bannerImgSrc}" alt="${escapeHtml(CFG.brandName)} Overview" style="max-width:620px;width:100%;height:auto;border-radius:8px;border:1px solid #dbe3ee;display:block;"></div>`
            : '';
        return `
            <table width="680" cellpadding="0" cellspacing="0" border="0" style="max-width:680px;width:100%;border-collapse:collapse;${OUTLOOK_BODY_STYLE}">
                <tr>
                    <td style="${OUTLOOK_BODY_STYLE}">
                        ${html}
                        ${bannerHtml}
                        ${buildLinksHtmlBlock(links, lang)}
                    </td>
                </tr>
            </table>
        `;
    }

    function buildTemplateHtml(tplId, lang, v, bannerImgSrc) {
        const d = getLangData(lang);
        const det = d.details || {};
        const em = d.email || {};
        const linksHtml = buildLinksHtmlBlock(v.links, lang);
        const sigHtml = buildSignatureHtml(v.sender, lang);
        const bannerHtml = bannerImgSrc
            ? `<div style="margin:12pt 0;"><img src="${bannerImgSrc}" alt="${escapeHtml(CFG.brandName)} Overview" style="max-width:640px;width:100%;height:auto;border-radius:8px;border:1px solid #dbe3ee;display:block;"></div>`
            : '';
        const greetHtml = (lang === 'en')
            ? `Dear Khun ${escapeHtml(v.clientName)}${v.companyLine ? '<br>' + escapeHtml(v.companyLine) : ''}`
            : `เรียน คุณ${escapeHtml(v.clientName)}${v.companyLine ? '<br>' + escapeHtml(v.companyLine) : ''}`;

        const baseWrap = (inner) => `
            <table width="680" cellpadding="0" cellspacing="0" border="0" style="max-width:680px;width:100%;border-collapse:collapse;${OUTLOOK_BODY_STYLE}">
                <tr><td style="${OUTLOOK_BODY_STYLE}">${inner}</td></tr>
            </table>
        `;
        const cardTdStyle = `border:1px solid #dbe3ee;border-radius:6pt;padding:8pt 10pt;background:#f8fafc;vertical-align:top;${OUTLOOK_MSO_FONT}font-size:15pt;line-height:1.35;color:#1f2937;`;

        if (tplId === 'overview') {
            const lead = lang === 'en'
                ? `I would like to share additional details about ${escapeHtml(CFG.brandName)} along with reference materials for your consideration.`
                : `ขออนุญาตแจ้งข้อมูลเพิ่มเติมเกี่ยวกับ ${escapeHtml(CFG.brandName)} พร้อมเอกสารแนบเพื่อประกอบการพิจารณาค่ะ`;
            const hlHtml = (em.overviewHighlights || []).map(h => `
                <p style="${OUTLOOK_P_STYLE}"><strong>${escapeHtml(h.title)}</strong><br>${escapeHtml(h.desc)}</p>
            `).join('');
            const cards = em.overviewCards || [];
            const cardsHtml = cards.length ? `
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:10pt 0 12pt 0;border-collapse:separate;border-spacing:6pt 0;">
                    <tr>
                        ${cards.map(c => `
                            <td width="${Math.floor(100 / cards.length)}%" style="${cardTdStyle}">
                                <strong style="color:#0f172a;${OUTLOOK_MSO_FONT}font-size:15pt;">${escapeHtml(c.title)}</strong><br>${escapeHtml(c.desc)}
                            </td>
                        `).join('')}
                    </tr>
                </table>
            ` : '';
            const featTitle = em.overviewFeaturesTitle || (lang === 'en' ? `Key Features in ${CFG.brandName} :` : `Feature ที่รวมอยู่ใน ${CFG.brandName} มีดังนี้ :`);
            const featHtml = (em.overviewFeatures || []).length ? `
                <div style="${OUTLOOK_H2_STYLE}font-style:italic;text-decoration:underline;">${escapeHtml(featTitle)}</div>
                <ul style="margin:0 0 10pt 0;padding-left:18pt;${OUTLOOK_BODY_STYLE}">
                    ${em.overviewFeatures.map(f => `<li style="${OUTLOOK_LI_STYLE}">${escapeHtml(f)}</li>`).join('')}
                </ul>
            ` : '';

            return baseWrap(`
                <p style="${OUTLOOK_P_STYLE}">${greetHtml}</p>
                <p style="${OUTLOOK_P_STYLE}">${lead}</p>
                <div style="${OUTLOOK_H1_STYLE}font-style:italic;">${escapeHtml(em.overviewHeadline || CFG.brandName)}</div>
                <p style="${OUTLOOK_P_STYLE}">${escapeHtml(em.overviewIntro || d.heroDesc || '')}</p>
                ${hlHtml}
                ${cardsHtml}
                ${featHtml}
                ${bannerHtml}
                ${linksHtml}
                ${sigHtml}
            `);
        }

        if (tplId === 'demo') {
            const locRow = v.location
                ? (lang === 'en'
                    ? `<br><strong>Venue / Meeting Link :</strong> ${escapeHtml(v.location)}`
                    : `<br><strong>สถานที่ / ลิงก์ประชุม :</strong> ${escapeHtml(v.location)}`)
                : '';
            const intro = lang === 'en'
                ? `On behalf of AppliCAD Public Company Limited, this email confirms our live demo session covering <strong>${escapeHtml(CFG.brandName)}</strong> and related solutions.`
                : `${v.hasCustomSender ? `ทางทีมงาน (<strong>${escapeHtml(v.sender)}</strong>) จากบริษัท แอพพลิแคด จำกัด (มหาชน)` : 'ทางบริษัท แอพพลิแคด จำกัด (มหาชน)'} ขอส่งอีเมลนี้เพื่อยืนยันการนัดหมายเข้าพบเพื่อ Demo ภาพรวมการใช้งาน <strong>${escapeHtml(CFG.brandName)}</strong> พร้อมแนบรายละเอียดผลิตภัณฑ์มาเพื่อประกอบการพิจารณาล่วงหน้าค่ะ`;
            const schedLabel = lang === 'en' ? 'Confirmed Demo Schedule :' : 'กำหนดการนัดหมายเข้าพบ Demo :';
            const demoBody = em.demoSummary || (lang === 'en'
                ? 'AppliCAD has delivered design and construction software solutions for over 30 years across 10,000+ organizations, backed by 100+ local engineers providing installation, training, license management, and technical support.'
                : 'AppliCAD ให้บริการซอฟต์แวร์ด้านการออกแบบและงานก่อสร้างมากว่า 30 ปี ดูแลลูกค้ากว่า 10,000 ราย พร้อมทีมวิศวกรกว่า 100 คนดูแลตั้งแต่การติดตั้ง อบรมการใช้งาน ซัพพอร์ตภาษาไทย ไปจนถึงการจัดการ License ค่ะ');

            return baseWrap(`
                <p style="${OUTLOOK_P_STYLE}">${greetHtml}</p>
                <p style="${OUTLOOK_P_STYLE}">${intro}</p>
                <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:10pt 0 12pt 0;border:1px solid #bfdbfe;border-radius:6pt;background:#eff6ff;">
                    <tr>
                        <td style="padding:9pt 12pt;${OUTLOOK_MSO_FONT}font-size:15pt;line-height:1.45;color:#1e3a8a;">
                            <strong>${schedLabel}</strong> ${escapeHtml(v.dateStr)}${locRow}
                        </td>
                    </tr>
                </table>
                <p style="${OUTLOOK_P_STYLE}">${escapeHtml(demoBody)}</p>
                ${bannerHtml}
                ${linksHtml}
                ${sigHtml}
            `);
        }

        if (tplId === 'install') {
            const supInfo = getSupportInfo(lang);
            const titleInst = em.installTitle || (lang === 'en' ? `${CFG.brandName} Download Links & Installation Guide` : `ลิงก์ดาวน์โหลดโปรแกรม ${CFG.brandName} และคู่มือขั้นตอนการติดตั้ง`);
            const introInst = em.installIntro || (lang === 'en'
                ? `Please find the ${CFG.brandName} installers and setup instructions below to prepare your workstation :`
                : `ขอส่งลิงก์ตัวติดตั้งโปรแกรม ${CFG.brandName} พร้อมคู่มือการติดตั้งและการจัดการสิทธิ์การใช้งานตามรายละเอียดด้านล่างค่ะ`);
            const footInst = em.installFooter || (lang === 'en'
                ? `If you encounter any issues during setup, please reply to this email or contact ${supInfo.teamName} directly.`
                : `หากติดขัดขั้นตอนใดระหว่างการติดตั้ง สามารถตอบกลับอีเมลนี้หรือโทรติดต่อ${supInfo.teamName} ได้ทันทีค่ะ`);
            return baseWrap(`
                <p style="${OUTLOOK_P_STYLE}">${greetHtml}</p>
                <div style="${OUTLOOK_H1_STYLE}">${escapeHtml(titleInst)}</div>
                <p style="${OUTLOOK_P_STYLE}">${escapeHtml(introInst)}</p>
                <ol style="margin:0 0 10pt 0;padding-left:18pt;${OUTLOOK_BODY_STYLE}">
                    ${(em.installSteps || []).map(s => `<li style="${OUTLOOK_LI_STYLE}"><strong>${escapeHtml(s.title)} :</strong> ${escapeHtml(s.desc)}</li>`).join('')}
                </ol>
                ${linksHtml}
                <p style="margin:10pt 0 0 0;${OUTLOOK_BODY_STYLE}">${escapeHtml(footInst)}</p>
                ${sigHtml}
            `);
        }

        // compare
        const cols = det.compareCols || [];
        const rows = det.compareRows || [];
        const renderVal = (val) => val === true
            ? `<span style="color:#059669;font-weight:700;${OUTLOOK_MSO_FONT}font-size:15pt;">&#10003;</span>`
            : (val === false ? `<span style="color:#94a3b8;${OUTLOOK_MSO_FONT}font-size:15pt;">${lang === 'en' ? 'No' : 'ไม่มี'}</span>` : escapeHtml(val));
        const introCmp = em.compareIntro || (lang === 'en'
            ? `Here is a side-by-side comparison of ${CFG.brandName} editions to help select the right option for your team :`
            : `ขอส่งตารางสรุปเปรียบเทียบความสามารถของแต่ละรุ่นของ ${CFG.brandName} เพื่อประกอบการเลือกรุ่นที่เหมาะสมกับทีมค่ะ`);
        const refText = lang === 'en' ? 'Official Reference Page' : 'ตรวจสอบรายละเอียดเพิ่มเติมบนเว็บไซต์ทางการ';
        const refUrl = det.compareRefUrl || CFG.officialUrl;

        return baseWrap(`
            <p style="${OUTLOOK_P_STYLE}">${greetHtml}</p>
            <div style="${OUTLOOK_H1_STYLE}">${escapeHtml(det.compareTitle || CFG.brandName)}</div>
            <p style="${OUTLOOK_P_STYLE}">${escapeHtml(introCmp)}</p>
            <table width="100%" cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#cbd5e1;${OUTLOOK_BODY_STYLE}margin-bottom:10pt;">
                <thead>
                    <tr style="background:#f1f5f9;">
                        <th align="left" style="${OUTLOOK_TH_STYLE}">${escapeHtml(det.compareFeatureCol || (lang === 'en' ? 'Capability' : 'รายการเปรียบเทียบ'))}</th>
                        ${cols.map(c => `
                            <th align="center" style="${OUTLOOK_TH_STYLE}${c.featured ? 'background:#dbeafe;color:#1d4ed8;' : ''}">${escapeHtml(c.label)}${c.tag ? ` (${escapeHtml(c.tag)})` : ''}</th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${rows.map(r => `
                        <tr>
                            <td style="${OUTLOOK_CELL_STYLE}font-weight:700;color:#0f172a;">${escapeHtml(r.feature)}</td>
                            ${(r.values || []).map((val, idx) => `
                                <td align="center" style="${OUTLOOK_CELL_STYLE}${cols[idx] && cols[idx].featured ? 'background:#f8fbff;' : ''}">${renderVal(val)}</td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <p style="${OUTLOOK_P_STYLE}">${escapeHtml(refText)} : <a href="${escapeHtml(refUrl)}" target="_blank" style="${OUTLOOK_LINK_STYLE}">${escapeHtml(refUrl)}</a></p>
            ${bannerHtml}
            ${linksHtml}
            ${sigHtml}
        `);
    }

    function getActiveInlineBannerAttachment() {
        return emailAttachments.find(a => a.selected && a.inlineEligible) || null;
    }

    function getCompletePlainEmailBody() {
        const base = document.getElementById('emailBody').value.trim();
        return base + buildLinksPlainBlock(getSelectedPageLinks(), currentLang);
    }

    function updateHtmlPreviewBox() {
        const box = document.getElementById('emailHtmlPreview');
        if (!box) return;
        const inlineAtt = getActiveInlineBannerAttachment();
        const previewBannerSrc = inlineAtt ? (inlineAtt.dataUrl || inlineAtt.src || '') : '';
        if (isManualBodyEdit) {
            box.innerHTML = convertPlainToStyledHtml(document.getElementById('emailBody').value, previewBannerSrc, getSelectedPageLinks(), currentLang);
        } else {
            box.innerHTML = buildTemplateHtml(activeEmailTemplate, currentLang, getEmailFormValues(), previewBannerSrc);
        }
    }

    function rebuildEmailDraft(updateSubject) {
        const v = getEmailFormValues();
        if (updateSubject) {
            document.getElementById('emailSubject').value = buildTemplateSubject(activeEmailTemplate, currentLang);
        }
        if (!isManualBodyEdit) {
            document.getElementById('emailBody').value = buildTemplatePlainText(activeEmailTemplate, currentLang, v, false);
        }
        updateHtmlPreviewBox();
    }

    function syncEmailModalLabels() {
        const em = getUi(currentLang).email;
        document.getElementById('emailModalHeading').textContent = em.modalTitle;
        document.getElementById('lblTemplateSelect').textContent = em.lblTemplateSelect;
        document.getElementById('lblEmailTo').textContent = em.lblTo;
        document.getElementById('emailTo').placeholder = em.phTo;
        document.getElementById('lblEmailDate').textContent = em.lblDate;
        document.getElementById('lblClientName').textContent = em.lblClientName;
        document.getElementById('lblClientCompany').textContent = em.lblClientCompany;
        document.getElementById('lblSenderName').textContent = em.lblSenderName;
        document.getElementById('emailClientName').placeholder = em.phClientName;
        document.getElementById('emailClientCompany').placeholder = em.phClientCompany;
        document.getElementById('emailSenderName').placeholder = em.phSenderName;
        document.getElementById('lblDemoLocation').textContent = em.lblDemoLocation;
        document.getElementById('emailDemoLocation').placeholder = em.phDemoLocation;
        document.getElementById('lblManualEditHint').textContent = em.lblManualEditHint;
        document.getElementById('btnResetTemplate').textContent = em.btnResetTemplate;
        document.getElementById('lblEmailSubject').textContent = em.lblSubject;
        document.getElementById('lblEmailBody').textContent = em.lblBody;
        document.getElementById('btnModePreview').textContent = em.btnModePreview;
        document.getElementById('btnModeEdit').textContent = em.btnModeEdit;
        document.getElementById('lblPageLinksTitle').textContent = em.lblPageLinksTitle;
        document.getElementById('btnClearLinks').textContent = em.btnClearLinks;
        document.getElementById('lblAttachTitle').textContent = em.lblAttachTitle;
        document.getElementById('lblAttachAdd').textContent = em.lblAttachAdd;
        document.getElementById('lblAttachHint').textContent = em.lblAttachHint;
        document.getElementById('btnCopyEmailText').textContent = em.btnCopy;
        document.getElementById('btnMailtoText').textContent = em.btnMailto;
        document.getElementById('btnEmlText').textContent = em.btnEml;
        document.getElementById('toastText').textContent = getUi(currentLang).toastCopied;
    }

    function openEmailModal() {
        initDefaultAttachments();
        syncEmailModalLabels();

        const tomorrowIso = getTomorrowIsoDate();
        document.getElementById('emailDatePicker').value = tomorrowIso;
        const dInit = parseIsoDateLocal(tomorrowIso);
        dtViewYear = dInit.getFullYear();
        dtViewMonth = dInit.getMonth();
        if (!document.getElementById('emailTimePicker').value) {
            document.getElementById('emailTimePicker').value = '14:00';
        }
        closeDateTimePopover();
        updateDateFormattedHint();

        if (selectedPageLinkIds.size === 0) {
            applyPresetLinksForTemplate(activeEmailTemplate);
        }

        isManualBodyEdit = false;
        updateManualEditBanner();
        renderTemplateButtons();
        renderPageLinksSelector();
        renderAttachmentsGrid();
        setEmailViewMode('preview');
        rebuildEmailDraft(true);

        document.getElementById('emailModalBackdrop').classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeEmailModal() {
        closeDateTimePopover();
        document.getElementById('emailModalBackdrop').classList.remove('open');
        if (!document.getElementById('liquidGlassModal')?.classList.contains('open')) {
            document.body.style.overflow = '';
        }
    }

    function handleBackdropClick(e) {
        if (e.target && e.target.id === 'emailModalBackdrop') closeEmailModal();
    }

    function renderAttachmentsGrid() {
        const grid = document.getElementById('attachGrid');
        grid.innerHTML = emailAttachments.map(att => {
            const previewSrc = att.dataUrl || att.src || '';
            const thumbHtml = att.isImage && previewSrc
                ? `<img class="attach-thumb" src="${escapeHtml(previewSrc)}" alt="${escapeHtml(att.name)}">`
                : `<div class="attach-file-badge">FILE</div>`;
            return `
                <div class="attach-item ${att.selected ? 'selected' : ''}" onclick="toggleAttachment('${escapeAttr(att.id)}')">
                    ${thumbHtml}
                    <div class="attach-meta">
                        <span class="attach-name">${escapeHtml(att.name)}</span>
                        <span class="attach-sub">${escapeHtml(att.sub || att.mime)}</span>
                    </div>
                    <span class="attach-check">✓</span>
                </div>
            `;
        }).join('');
    }

    function toggleAttachment(id) {
        const item = emailAttachments.find(a => a.id === id);
        if (!item) return;
        item.selected = !item.selected;
        renderAttachmentsGrid();
        updateHtmlPreviewBox();
    }

    function handleExtraFiles(event) {
        const files = Array.from(event.target.files || []);
        files.forEach((file, idx) => {
            const reader = new FileReader();
            reader.onload = function (e) {
                emailAttachments.push({
                    id: 'att_custom_' + Date.now() + '_' + idx,
                    name: file.name,
                    sub: Math.max(1, Math.round(file.size / 1024)) + ' KB',
                    mime: file.type || 'application/octet-stream',
                    dataUrl: e.target.result,
                    selected: true,
                    isImage: (file.type || '').startsWith('image/')
                });
                renderAttachmentsGrid();
            };
            reader.readAsDataURL(file);
        });
        event.target.value = '';
    }

    async function copyEmailDraft() {
        const plain = getCompletePlainEmailBody();
        const htmlDoc = buildFinalEmailHtmlDocument('');
        if (navigator.clipboard && window.ClipboardItem) {
            try {
                const item = new ClipboardItem({
                    'text/html': new Blob([htmlDoc], { type: 'text/html' }),
                    'text/plain': new Blob([plain], { type: 'text/plain' })
                });
                await navigator.clipboard.write([item]);
                showToast(getUi(currentLang).toastEmailCopied);
                return;
            } catch (e) {}
        }
        writeTextSafe(plain, getUi(currentLang).toastEmailCopied);
    }

    function openMailtoClient() {
        const to = document.getElementById('emailTo').value.trim();
        const subject = encodeURIComponent(document.getElementById('emailSubject').value.trim());
        const body = encodeURIComponent(getCompletePlainEmailBody().slice(0, 1400));
        window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
    }

    function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let binary = '';
        bytes.forEach(b => { binary += String.fromCharCode(b); });
        return btoa(binary);
    }

    function wrapBase64(b64) {
        return (b64.match(/.{1,76}/g) || []).join('\r\n');
    }

    async function resolveAttachmentBase64(att) {
        if (att.dataUrl) {
            const commaIdx = att.dataUrl.indexOf(',');
            return commaIdx > -1 ? att.dataUrl.slice(commaIdx + 1) : '';
        }
        if (att.src) {
            const resp = await fetch(att.src);
            const blob = await resp.blob();
            return await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = () => {
                    const res = String(reader.result || '');
                    const idx = res.indexOf(',');
                    resolve(idx > -1 ? res.slice(idx + 1) : '');
                };
                reader.readAsDataURL(blob);
            });
        }
        return '';
    }

    function buildFinalEmailHtmlDocument(cidBannerRef) {
        const innerHtml = isManualBodyEdit
            ? convertPlainToStyledHtml(document.getElementById('emailBody').value, cidBannerRef, getSelectedPageLinks(), currentLang)
            : buildTemplateHtml(activeEmailTemplate, currentLang, getEmailFormValues(), cidBannerRef);

        return [
            '<!DOCTYPE html>',
            `<html lang="${currentLang}" xmlns="http://www.w3.org/TR/REC-html40" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">`,
            '<head>',
            '<meta charset="utf-8">',
            '<meta http-equiv="Content-Type" content="text/html; charset=utf-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<!--[if gte mso 9]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->',
            '<style type="text/css">',
            "body, table, td, th, p, div, li, span, a { font-family: 'TH Sarabun New', 'Sarabun', Tahoma, Arial, sans-serif; font-size: 15pt; mso-ascii-font-family: 'TH Sarabun New'; mso-hansi-font-family: 'TH Sarabun New'; mso-bidi-font-family: 'TH Sarabun New'; line-height: 1.45; }",
            '</style>',
            '</head>',
            `<body style="margin:0;padding:16pt 20pt;background-color:#ffffff;${OUTLOOK_BODY_STYLE}">`,
            innerHtml,
            '</body>',
            '</html>'
        ].join('\r\n');
    }

    async function buildEmlPayload() {
        const to = document.getElementById('emailTo').value.trim();
        const subject = document.getElementById('emailSubject').value.trim();
        const plainBody = getCompletePlainEmailBody();
        const selectedAtts = emailAttachments.filter(a => a.selected);
        const inlineAtt = getActiveInlineBannerAttachment();
        const fileAtts = selectedAtts.filter(a => a !== inlineAtt);

        const ts = Date.now();
        const bMixed = `----=_CI3D_MIXED_${ts}`;
        const bRelated = `----=_CI3D_RELATED_${ts}`;
        const bAlt = `----=_CI3D_ALT_${ts}`;
        const encodedSubject = '=?UTF-8?B?' + utf8ToBase64(subject) + '?=';
        const cidRef = inlineAtt ? `cid:${inlineAtt.cid}` : '';
        const htmlDoc = buildFinalEmailHtmlDocument(cidRef);

        let eml = '';
        eml += 'X-Unsent: 1\r\n';
        if (to) eml += `To: ${to}\r\n`;
        eml += `Subject: ${encodedSubject}\r\n`;
        eml += 'MIME-Version: 1.0\r\n';
        eml += `Content-Type: multipart/mixed; boundary="${bMixed}"\r\n\r\n`;

        eml += `--${bMixed}\r\n`;
        eml += `Content-Type: multipart/related; boundary="${bRelated}"\r\n\r\n`;
        eml += `--${bRelated}\r\n`;
        eml += `Content-Type: multipart/alternative; boundary="${bAlt}"\r\n\r\n`;

        eml += `--${bAlt}\r\n`;
        eml += 'Content-Type: text/plain; charset="utf-8"\r\n';
        eml += 'Content-Transfer-Encoding: base64\r\n\r\n';
        eml += wrapBase64(utf8ToBase64(plainBody)) + '\r\n\r\n';

        eml += `--${bAlt}\r\n`;
        eml += 'Content-Type: text/html; charset="utf-8"\r\n';
        eml += 'Content-Transfer-Encoding: base64\r\n\r\n';
        eml += wrapBase64(utf8ToBase64(htmlDoc)) + '\r\n\r\n';
        eml += `--${bAlt}--\r\n\r\n`;

        if (inlineAtt) {
            try {
                const b64 = await resolveAttachmentBase64(inlineAtt);
                if (b64) {
                    const safeName = inlineAtt.name.replace(/"/g, '');
                    eml += `--${bRelated}\r\n`;
                    eml += `Content-Type: ${inlineAtt.mime}; name="${safeName}"\r\n`;
                    eml += 'Content-Transfer-Encoding: base64\r\n';
                    eml += `Content-ID: <${inlineAtt.cid}>\r\n`;
                    eml += `Content-Disposition: inline; filename="${safeName}"\r\n\r\n`;
                    eml += wrapBase64(b64) + '\r\n\r\n';
                }
            } catch (e) {}
        }
        eml += `--${bRelated}--\r\n\r\n`;

        for (const att of fileAtts) {
            try {
                const b64 = await resolveAttachmentBase64(att);
                if (!b64) continue;
                const safeName = att.name.replace(/"/g, '');
                eml += `--${bMixed}\r\n`;
                eml += `Content-Type: ${att.mime}; name="${safeName}"\r\n`;
                eml += 'Content-Transfer-Encoding: base64\r\n';
                eml += `Content-Disposition: attachment; filename="${safeName}"\r\n\r\n`;
                eml += wrapBase64(b64) + '\r\n\r\n';
            } catch (e) {}
        }
        eml += `--${bMixed}--\r\n`;
        return eml;
    }

    async function downloadEmlWithAttachments() {
        const eml = await buildEmlPayload();
        const blob = new Blob([eml], { type: 'message/rfc822;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const prefix = CFG.brandName.replace(/\s+/g, '-');
        const fileMap = {
            overview: `${prefix}-Overview.eml`,
            demo: `${prefix}-Demo-Invitation.eml`,
            install: `${prefix}-Installation-Guide.eml`,
            compare: `${prefix}-Plan-Comparison.eml`
        };
        a.download = fileMap[activeEmailTemplate] || `${prefix}-Email.eml`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1500);
        showToast(getUi(currentLang).toastEmlDone);
    }

    // =========================================
    // LIQUID GLASS POP-UP (SALES TECHNIQUES)
    // =========================================
    function renderGlassModal() {
        const box = document.getElementById('liquidGlassContent');
        if (!box) return;
        const d = getLangData(currentLang);
        const ui = getUi(currentLang);
        const gl = d.glass || {};

        const bodyHTML = glassActiveTab === 'story' ? `
            <div class="lg-single-pane">
                <div class="lg-pane-label"><span>${escapeHtml(gl.storyLabel || ui.storyLabelDefault)}</span></div>
                <p class="lg-story-text">${gl.salesStoryHtml || ''}</p>
                <div class="lg-pillars">
                    ${(gl.pillars || []).map(p => `
                        <details class="lg-pillar-row" name="lg-pillar-acc">
                            <summary>${escapeHtml(p.title)}</summary>
                            <p>${escapeHtml(p.desc)}</p>
                        </details>
                    `).join('')}
                </div>
            </div>
        ` : `
            <div class="lg-single-pane">
                <div class="lg-pane-label"><span>${escapeHtml(ui.scriptSalesTitle)}</span></div>
                <pre class="lg-script-pre">${escapeHtml(gl.salesCopyText || '')}</pre>
            </div>
        `;

        box.innerHTML = `
            <div class="lg-pop-top">
                <div class="lg-seg" role="tablist">
                    <button type="button" class="lg-seg-btn ${glassActiveTab === 'story' ? 'active' : ''}" onclick="switchGlassTab('story')">${escapeHtml(ui.tabStory)}</button>
                    <button type="button" class="lg-seg-btn ${glassActiveTab === 'scripts' ? 'active' : ''}" onclick="switchGlassTab('scripts')">${escapeHtml(ui.tabScripts)}</button>
                </div>
                <button type="button" class="lg-esc-btn" onclick="closeGlassModal()" aria-label="Close">ESC ✕</button>
            </div>
            ${bodyHTML}
            <div class="lg-pop-foot">
                <span class="lg-foot-hint">${escapeHtml(ui.hintClose)}</span>
                <div class="lg-foot-actions">
                    <button type="button" class="lg-pill-dark" onclick="copyScript(event, 'salesCopyText')">
                        ${COPY_ICON}
                        <span>${escapeHtml(ui.btnCopySales)}</span>
                    </button>
                </div>
            </div>
        `;
    }

    function openGlassModal() {
        glassActiveTab = 'story';
        renderGlassModal();
        const m = document.getElementById('liquidGlassModal');
        if (m) {
            m.classList.add('open');
            m.setAttribute('aria-hidden', 'false');
            document.body.classList.add('lg-modal-open');
            document.body.style.overflow = 'hidden';
        }
    }

    function switchGlassTab(tab) { glassActiveTab = tab; renderGlassModal(); }

    function closeGlassModal() {
        const m = document.getElementById('liquidGlassModal');
        if (m) {
            m.classList.remove('open');
            m.setAttribute('aria-hidden', 'true');
        }
        document.body.classList.remove('lg-modal-open');
        const emailOpen = document.getElementById('emailModalBackdrop')?.classList.contains('open');
        if (!emailOpen) document.body.style.overflow = '';
    }

    // =========================================
    // INIT & GLOBAL EXPORTS
    // =========================================
    mountShellMarkup();

    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    const sections = document.querySelectorAll('.content-section');
    function resolveTabIdFromKey(rawKey) {
        const k = String(rawKey || '').toLowerCase().trim().replace(/^#?tab-/, '');
        if (k === 'install' || k === 'download' || k === 'downloads') return 'tab-install';
        if (k === 'trial') return 'tab-trial';
        if (k === 'docs' || k === 'doc' || k === 'document' || k === 'manual') return 'tab-docs';
        if (k === 'sales' || k === 'sale') return 'tab-sales';
        if (k === 'faq' || k === 'faqs') return 'tab-faq';
        if (k === 'details' || k === 'overview') return 'tab-details';
        return '';
    }
    function activateTabById(tabId, updateUrl) {
        if (!tabId) return false;
        const targetLink = document.querySelector(`.sidebar-menu a[data-tab="${tabId}"]`);
        const targetEl = document.getElementById(tabId);
        if (!targetLink || !targetEl) return false;

        const prevScrollY = window.scrollY || window.pageYOffset || 0;
        const contentArea = document.querySelector('.content-area');
        const contentAbsTop = contentArea ? (contentArea.getBoundingClientRect().top + prevScrollY) : 0;
        clearScrollLockMinHeights();

        menuLinks.forEach(item => item.classList.remove('active'));
        sections.forEach(sec => sec.classList.remove('active-section'));
        targetLink.classList.add('active');
        targetEl.classList.add('active-section');

        if (updateUrl) {
            if (window.history && window.history.replaceState) {
                try { window.history.replaceState(null, '', '#' + tabId); } catch (e) {}
            }
            if (prevScrollY > 0) {
                const isMobile = window.innerWidth <= 900;
                const stickyTop = Math.max(0, Math.round(contentAbsTop - 82));
                const targetY = isMobile ? prevScrollY : Math.min(prevScrollY, stickyTop);
                lockScrollHeight(contentArea, targetY);
                scrollWindowInstant(targetY);
            }
            const sideMenu = targetLink.closest('.sidebar-menu');
            nudgeHorizontalOnly(sideMenu, targetLink);
        }
        return true;
    }
    function applyTabFromUrl() {
        let key = '';
        try {
            const params = new URLSearchParams(window.location.search);
            key = params.get('tab') || window.location.hash || '';
        } catch (e) {
            key = window.location.hash || '';
        }
        const tabId = resolveTabIdFromKey(key);
        if (tabId) {
            activateTabById(tabId, false);
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
    }
    menuLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            activateTabById(this.getAttribute('data-tab'), true);
        });
    });
    applyTabFromUrl();
    window.addEventListener('hashchange', applyTabFromUrl);

    document.addEventListener('click', function (e) {
        if (!dtPopoverOpen) return;
        const wrap = document.getElementById('dtPickerWrap');
        if (wrap && !wrap.contains(e.target)) closeDateTimePopover();
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (dtPopoverOpen) { closeDateTimePopover(); return; }
            closeGlassModal();
            closeEmailModal();
        }
    });

    window.addEventListener('ci3d:langchange', function (e) {
        const next = e && e.detail && e.detail.lang === 'en' ? 'en' : 'th';
        if (next !== currentLang) {
            currentLang = next;
            renderPage();
        }
    });

    // Expose global handlers for inline onclick/oninput attributes
    window.setLanguage = setLanguage;
    window.jumpToSection = jumpToSection;
    window.copyToClipboard = copyToClipboard;
    window.copyScript = copyScript;
    window.filterItems = filterItems;
    window.toggleInstallDrawer = toggleInstallDrawer;
    window.setGroupedTabCategory = setGroupedTabCategory;
    window.filterGroupedTab = filterGroupedTab;
    window.toggleDateTimePopover = toggleDateTimePopover;
    window.closeDateTimePopover = closeDateTimePopover;
    window.shiftCalMonth = shiftCalMonth;
    window.selectCalDay = selectCalDay;
    window.selectTimeSlot = selectTimeSlot;
    window.handleCustomTimeInput = handleCustomTimeInput;
    window.setLinkCategory = setLinkCategory;
    window.togglePageLink = togglePageLink;
    window.clearSelectedPageLinks = clearSelectedPageLinks;
    window.selectEmailTemplate = selectEmailTemplate;
    window.resetManualEditToTemplate = resetManualEditToTemplate;
    window.setEmailViewMode = setEmailViewMode;
    window.handleManualBodyEdit = handleManualBodyEdit;
    window.rebuildEmailDraft = rebuildEmailDraft;
    window.openEmailModal = openEmailModal;
    window.closeEmailModal = closeEmailModal;
    window.handleBackdropClick = handleBackdropClick;
    window.toggleAttachment = toggleAttachment;
    window.handleExtraFiles = handleExtraFiles;
    window.copyEmailDraft = copyEmailDraft;
    window.openMailtoClient = openMailtoClient;
    window.downloadEmlWithAttachments = downloadEmlWithAttachments;
    window.buildEmlPayload = buildEmlPayload;
    window.openGlassModal = openGlassModal;
    window.switchGlassTab = switchGlassTab;
    window.closeGlassModal = closeGlassModal;

    renderPage();
})();
