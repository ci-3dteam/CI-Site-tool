// ============================================================================
// CI-3D TOOLS — Unified Content Management System (CMS Data & Live Renderer)
// จัดการข้อมูลหน้าแรก และหน้าสินค้าทั้ง 10 รายการ (Install, Trial, Document, FAQ, Overview)
// ============================================================================

window.CI3D_DEFAULT_DATA = {
  "home": [
    {
      "id": "home_archicad",
      "slug": "archicad",
      "title": "ARCHICAD",
      "img": "images/Product logo/ARCHICAD.png",
      "link": "products/archicad.html",
      "desc": "ซอฟต์แวร์ BIM สำหรับออกแบบและเขียนแบบสถาปัตยกรรม",
      "isCustomIcon": false
    },
    {
      "id": "home_solibri",
      "slug": "solibri",
      "title": "SOLIBRI",
      "img": "images/Product logo/SOLIBRI.jpg",
      "link": "products/solibri.html",
      "desc": "ระบบตรวจสอบคุณภาพและความถูกต้องของโมเดล BIM",
      "isCustomIcon": false
    },
    {
      "id": "home_prota",
      "slug": "prota",
      "title": "PROTA",
      "img": "images/Product logo/PROTA.png",
      "link": "products/prota.html",
      "desc": "ซอฟต์แวร์ BIM วิเคราะห์และออกแบบโครงสร้างครบวงจร",
      "isCustomIcon": false
    },
    {
      "id": "home_primavera-p6",
      "slug": "primavera-p6",
      "title": "PRIMAVERA P6",
      "img": "images/Product logo/PRIMAVARA P6.png",
      "link": "products/primavera-p6.html",
      "desc": "ซอฟต์แวร์วางแผนและบริหารจัดการโครงการก่อสร้าง",
      "isCustomIcon": false
    },
    {
      "id": "home_render",
      "slug": "render",
      "title": "RENDER",
      "img": "images/Product logo/RENDER.jpg",
      "link": "products/render.html",
      "desc": "ซอฟต์แวร์เรนเดอร์ภาพนิ่ง แอนิเมชัน และ VR เสมือนจริง",
      "isCustomIcon": false
    },
    {
      "id": "home_gstarcad",
      "slug": "gstarcad",
      "title": "GSTARCAD",
      "img": "images/Product logo/GSTARCAD.png",
      "link": "products/gstarcad.html",
      "desc": "ซอฟต์แวร์เขียนแบบ 2D/3D CAD และ BIM ประสิทธิภาพสูง",
      "isCustomIcon": false
    },
    {
      "id": "home_idea-statica",
      "slug": "idea-statica",
      "title": "IDEA STATICA",
      "img": "images/Product logo/IDEA STATICA.jpg",
      "link": "products/idea-statica.html",
      "desc": "ซอฟต์แวร์วิเคราะห์และออกแบบจุดต่อโครงสร้างเหล็ก",
      "isCustomIcon": false
    },
    {
      "id": "home_site-around",
      "slug": "site-around",
      "title": "SITE AROUND",
      "img": "images/Product logo/SITE AROUND.jpg",
      "link": "products/site-around.html",
      "desc": "แพลตฟอร์มบริหารและควบคุมงานก่อสร้างบนคลาวด์",
      "isCustomIcon": false
    },
    {
      "id": "home_bluebeam",
      "slug": "bluebeam",
      "title": "BLUEBEAM",
      "img": "images/Product logo/BLUEBEAM.png",
      "link": "products/bluebeam.html",
      "desc": "โซลูชันตรวจแบบ ถอดปริมาณ และประสานงานผ่าน PDF",
      "isCustomIcon": false
    },
    {
      "id": "home_foxit-tools",
      "slug": "foxit-tools",
      "title": "Foxit Tools",
      "img": "images/Product logo/Foxit Tools.png",
      "link": "products/foxit-tools.html",
      "desc": "โปรแกรมจัดการและแก้ไขเอกสาร PDF สำหรับองค์กร",
      "isCustomIcon": false
    }
  ],
  "products": {
    "archicad": {
      "meta": {
        "slug": "archicad",
        "name": "ARCHICAD",
        "logo": "../images/Product logo/ARCHICAD.png",
        "homeLogo": "images/Product logo/ARCHICAD.png",
        "icon": "box",
        "pageTitle": "ARCHICAD",
        "pageDesc": "ซอฟต์แวร์ BIM สำหรับออกแบบและเขียนแบบสถาปัตยกรรม พร้อมลิงก์ตัวติดตั้ง เทมเพลต และคู่มือ",
        "siteUrl": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim",
        "siteLabel": "เปิดหน้า Google Site"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 29 (Tech Preview)",
          "desc": "ตัวติดตั้ง Archicad 29.0.0 INT | สำหรับทดสอบและฝ่ายซัพพอร์ต",
          "meta": "Windows (.exe)",
          "url": "https://dl.graphisoft.com/tech-preview/29/INT/Archicad-29.0.0-Technology-Preview-INT.exe",
          "btnLabel": "Windows (.exe)",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://dl.graphisoft.com/tech-preview/29/INT/Archicad-29.0.0-Technology-Preview-INT.exe",
          "iconType": "img",
          "iconValue": "../images/Product logo/Archicad new logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 28 Professional (Win)",
          "desc": "ตัวติดตั้งหลักรุ่น Professional | สำหรับระบบปฏิบัติการ Windows",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/oq3fVARkP",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/oq3fVARkP",
          "iconType": "img",
          "iconValue": "../images/Product logo/Archicad new logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 28 Professional (macOS)",
          "desc": "ตัวติดตั้งหลักรุ่น Professional | สำหรับระบบปฏิบัติการ macOS",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/1ezzsu7Gj",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/1ezzsu7Gj",
          "iconType": "img",
          "iconValue": "../images/Product logo/Archicad new logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 28 Standard / Solo (Win)",
          "desc": "ตัวติดตั้งหลักรุ่น Standard Solo | สำหรับระบบปฏิบัติการ Windows",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/Q75wUNyau",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Q75wUNyau",
          "iconType": "img",
          "iconValue": "../images/Archicad logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_5",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 28 Standard / Solo (macOS)",
          "desc": "ตัวติดตั้งหลักรุ่น Standard Solo | สำหรับระบบปฏิบัติการ macOS",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/gxqOhIIRU",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/gxqOhIIRU",
          "iconType": "img",
          "iconValue": "../images/Archicad logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_6",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 27 Professional",
          "desc": "Build 3001 ตัวติดตั้งหลัก | Update 27.2.1 ดูในหน้า Google Site",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/Kq0W2rTLF",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Kq0W2rTLF",
          "iconType": "img",
          "iconValue": "../images/Archicad PNG 26.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_7",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 27 Standard (Solo)",
          "desc": "Build 3003 ตัวติดตั้งหลัก | สำหรับลูกค้า Standard Solo",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/g46fAcsiC",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/g46fAcsiC",
          "iconType": "img",
          "iconValue": "../images/Archicad PNG 26.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_8",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก (Archicad Main Installers)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/archicad-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Archicad 26 Standard (Solo)",
          "desc": "Build 3003 ตัวติดตั้งหลัก | รวมเวอร์ชันเก่า 22–26 บน Google Site",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/45BpQZMPW",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/45BpQZMPW",
          "iconType": "img",
          "iconValue": "../images/Archicad PNG 25.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_9",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Template .TPL (v18–v27)",
          "desc": "ไฟล์เทมเพลตมาตรฐานองค์กร | v27: YbxYm3NJj / v26: 3LQ9V1qGR",
          "meta": "Google Site / NAS",
          "url": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/template-downloads",
          "btnLabel": "Google Site / NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/template-downloads",
          "iconType": "img",
          "iconValue": "../images/new Template.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_10",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ThaiBIM Installer (v23–v26)",
          "desc": "Add-on ถอดปริมาณและมาตรฐานไทย | v26 Direct: sharing/OuNw09Jyb",
          "meta": "Google Site / NAS",
          "url": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/thaibim-downloads",
          "btnLabel": "Google Site / NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/thaibim-downloads",
          "iconType": "img",
          "iconValue": "../images/ThaiBIM 2.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_11",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Eptar Reinforcement (v5–v7)",
          "desc": "ปลั๊กอินเสริมเหล็กโครงสร้าง الكอนกรีต | รองรับ Archicad 23–28",
          "meta": "Google Site / NAS",
          "url": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/eptar-downloads",
          "btnLabel": "Google Site / NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/poducts-aec3d-tools/01-archicad-bim/eptar-downloads",
          "iconType": "img",
          "iconValue": "../images/Eptar.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_12",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "MEP Modeler",
          "desc": "ปลั๊กอินส่วนเสริมงานระบบอาคาร | ท่อปรับอากาศ ประปา ไฟฟ้า",
          "meta": "Graphisoft Official",
          "url": "https://www.graphisoft.com/downloads/mep/",
          "btnLabel": "Graphisoft Official",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/downloads/mep/",
          "iconType": "img",
          "iconValue": "../images/Product logo/MEP.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_13",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Add-Ons & Goodies",
          "desc": "รวมปลั๊กอินส่วนเสริมและ Library | จากเว็บไซต์ทางการ Graphisoft",
          "meta": "Graphisoft Official",
          "url": "https://www.graphisoft.com/resources-and-support/downloads/?section=add-on",
          "btnLabel": "Graphisoft Official",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/resources-and-support/downloads/?section=add-on",
          "iconType": "img",
          "iconValue": "../images/Add-On.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_14",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "License Manager Tool (LMT)",
          "desc": "โปรแกรมจัดการ Download / Upload | สิทธิ์ใช้งาน Software Key & Dongle",
          "meta": "Win / Mac",
          "url": "https://www.graphisoft.com/downloads/licensing/help/INT/pc",
          "btnLabel": "Win / Mac",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/downloads/licensing/help/INT/pc",
          "iconType": "img",
          "iconValue": "../images/LMT.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_15",
          "layout": "grid",
          "subsection": "เทมเพลต ปลั๊กอินเสริม และเครื่องมือจัดการ License (Templates, Add-ons & Tools)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "CodeMeter Driver",
          "desc": "ไดรเวอร์ควบคุม Hardware Key | และระบบป้องกันสิทธิ์การใช้งาน",
          "meta": "Graphisoft Official",
          "url": "https://www.graphisoft.com/downloads/protection_key",
          "btnLabel": "Graphisoft Official",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/downloads/protection_key",
          "iconType": "text",
          "iconValue": "CM",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ลงทะเบียนทดลองใช้ Archicad 30 วัน",
          "desc": "หน้าลงทะเบียนรับสิทธิ์ทดลองใช้ผ่านบัญชี Graphisoft ID สำหรับลูกค้าใหม่บนเว็บไซต์ทางการ",
          "meta": "",
          "url": "https://www.graphisoft.com/en-th/trial/archicad/",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/en-th/trial/archicad/",
          "iconType": "img",
          "iconValue": "../images/Product logo/Archicad new logo.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "วิธีการขอทดลองใช้งาน Archicad Trial For Free",
          "desc": "เอกสารแนะนำขั้นตอนการขอสิทธิ์ทดลองใช้งานฟรีสำหรับส่งให้ลูกค้า (Synology NAS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/1wguUt5AT",
          "btnLabel": "เปิดเอกสาร",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/1wguUt5AT",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้ง Archicad - Install Trial",
          "desc": "ขั้นตอนการติดตั้งและเปิดใช้งานโหมด Trial (Google Drive / Archicad 27–28)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1Qg2WdFWrKMJ10HzVvSkm1IJVUWxFNUJr/view?usp=drive_link",
          "btnLabel": "เปิดเอกสาร",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1Qg2WdFWrKMJ10HzVvSkm1IJVUWxFNUJr/view?usp=drive_link",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการลงทะเบียนบัญชี Graphisoft ID",
          "desc": "ขั้นตอนการสมัครและยืนยันอีเมล Graphisoft ID สำหรับผูกสิทธิ์ใช้งาน",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/Ylg7te9v0",
          "btnLabel": "เปิดเอกสาร",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Ylg7te9v0",
          "iconType": "text",
          "iconValue": "ID",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้ง Archicad 28 (Install Manual)",
          "desc": "ขั้นตอนการติดตั้งโปรแกรม Archicad 28 ภาษาไทย (Synology NAS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/BSUXwkc4g",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/BSUXwkc4g",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ขั้นตอนการ Download / Upload License Softkey",
          "desc": "คู่มือดึงและฝากสิทธิ์ใช้งาน Software Key ผ่าน License Manager Tool",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/boDN2oUNU",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/boDN2oUNU",
          "iconType": "text",
          "iconValue": "KEY",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ขั้นตอนการ Return License และการ Update Version",
          "desc": "คู่มือการคืนสิทธิ์ License เพื่อย้ายเครื่องและการอัปเดต Build ของโปรแกรม",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/qlc5rrwI0",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/qlc5rrwI0",
          "iconType": "text",
          "iconValue": "UPD",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ขั้นตอนการ Upgrade CodeMeter Archicad",
          "desc": "คู่มือการอัปเกรดไดรเวอร์และเฟิร์มแวร์ CodeMeter สำหรับผู้ถือคีย์",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/V5lnEMwtN",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/V5lnEMwtN",
          "iconType": "text",
          "iconValue": "CM",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คลังรวมคู่มือติดตั้งและแก้ไขปัญหา Archicad (Support)",
          "desc": "คลังรวมไฟล์คู่มือการติดตั้งและแก้ไขปัญหาสำหรับทีมเทคนิคบน Synology",
          "meta": "",
          "url": "https://app-service.synology.me:8080/fsdownload/zWiSsbdKw/",
          "btnLabel": "ชุดติดตั้ง",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/fsdownload/zWiSsbdKw/",
          "iconType": "text",
          "iconValue": "ZIP",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_6",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สเปคคอมพิวเตอร์ที่แนะนำ (Hardware Recommend)",
          "desc": "เอกสาร System Requirements สำหรับ Archicad 28 (v27: eWOywb6Jw / v26: 1VVJhlj2D)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/H2G7d12x7",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/H2G7d12x7",
          "iconType": "text",
          "iconValue": "SPEC",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_7",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สไลด์นำเสนอ Archicad สำหรับฝ่ายขาย",
          "desc": "สไลด์แนะนำผลิตภัณฑ์และจุดเด่น Archicad สำหรับนำเสนอลูกค้า",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/Qzi8ieSLD",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Qzi8ieSLD",
          "iconType": "text",
          "iconValue": "PPT",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_8",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบ Archicad vs Revit vs SketchUp",
          "desc": "เอกสารเปรียบเทียบความสามารถซอฟต์แวร์ BIM และตารางฟีเจอร์ (Synology NAS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/Hjnj8gM4J",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Hjnj8gM4J",
          "iconType": "text",
          "iconValue": "CMP",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_9",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เปรียบเทียบ Archicad Pro vs Solo & Subscription",
          "desc": "ตารางเปรียบเทียบรุ่น Pro vs Solo (wyHeH9PHg) และ Subscription (3gjdkaW6A)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/wyHeH9PHg",
          "btnLabel": "Pro vs Solo",
          "url2": "https://app-service.synology.me:8080/sharing/3gjdkaW6A",
          "btnLabel2": "Subscription",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/wyHeH9PHg",
          "iconType": "text",
          "iconValue": "CMP",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_10",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Outline Training หลักสูตรอบรม Archicad",
          "desc": "โครงสร้างเนื้อหาหลักสูตรฝึกอบรมการใช้งาน Archicad (Zoho WorkDrive)",
          "meta": "",
          "url": "https://workdrive.zoho.com/folder/u03w6a0590bc870cb40dfaadbe3705715fb15",
          "btnLabel": "เปิดโฟลเดอร์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://workdrive.zoho.com/folder/u03w6a0590bc870cb40dfaadbe3705715fb15",
          "iconType": "text",
          "iconValue": "TRN",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_11",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือติดตั้ง ThaiBIM & Eptar Reinforcement",
          "desc": "วิธีการติดตั้ง ThaiBIM (Ajbufkmfn) และ Eptar Reinforcement 6.0/7.0 (NSZfwCGHZ)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/Ajbufkmfn",
          "btnLabel": "คู่มือ ThaiBIM",
          "url2": "https://app-service.synology.me:8080/sharing/NSZfwCGHZ",
          "btnLabel2": "คู่มือ Eptar",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Ajbufkmfn",
          "iconType": "text",
          "iconValue": "ADD",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_12",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และแบบฟอร์มบริการ Archicad",
          "desc": "รออัปเดตลิงก์เอกสารและแบบฟอร์มจากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-dark",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_archicad_1",
          "question": "Archicad รุ่น Standard (Solo) กับรุ่น Professional แตกต่างกันอย่างไร?",
          "answer": "รุ่น <strong>Professional</strong> รองรับการทำงานร่วมกันหลายผู้ใช้ผ่าน <strong>Teamwork / BIMcloud</strong>, รองรับการเชื่อมโยงไฟล์โมเดลด้วย <strong>Hotlinked Modules</strong>, รองรับการเรนเดอร์ภาพภายในโปรแกรมด้วย <strong>CineRender</strong> และสามารถตั้งค่าแชร์สิทธิ์ใช้งานแบบ <strong>Network License (VPN / LAN)</strong> ได้ ในขณะที่รุ่น <strong>Standard (Solo)</strong> เหมาะสำหรับการทำงานแบบผู้ใช้เดี่ยว (Standalone)"
        },
        {
          "id": "faq_archicad_2",
          "question": "รูปแบบ License ของ Archicad มีกี่แบบ และย้ายเครื่องอย่างไร?",
          "answer": "มี 3 รูปแบบหลัก ได้แก่ <strong>1. Cloud-based License</strong> (ล็อกอินใช้งานออนไลน์ด้วยอีเมล Graphisoft ID), <strong>2. License Standalone (Software Key)</strong> (ใช้โปรแกรม License Manager Tool ดาวน์โหลดหรืออัปโหลดคีย์ขึ้นคลาวด์เมื่อต้องการย้ายเครื่อง) และ <strong>3. License Network</strong> (แชร์สิทธิ์ผ่านเซิร์ฟเวอร์ภายในองค์กรผ่าน LAN หรือ VPN เฉพาะรุ่น Professional)"
        },
        {
          "id": "faq_archicad_3",
          "question": "หากต้องการขอสิทธิ์ทดลองใช้งาน (Free Trial 30 วัน) ต้องทำอย่างไร?",
          "answer": "ลูกค้าใหม่สามารถลงทะเบียนสร้างบัญชี <strong>Graphisoft ID</strong> และกดขอรับสิทธิ์ทดลองใช้ 30 วันได้ที่หน้า <a href=\"https://www.graphisoft.com/en-th/trial/archicad/\" target=\"_blank\" style=\"color:var(--accent-color);\">Graphisoft Official Trial</a> หรือส่งลิงก์คู่มือวิธีการขอทดลองใช้งานจากหมวด <strong>ทดลองใช้ (Trial)</strong> ให้ลูกค้าดำเนินการตามขั้นตอนได้ทันที"
        },
        {
          "id": "faq_archicad_supa_2",
          "question": "สเปคคอมพิวเตอร์ขั้นต่ำที่แนะนำคืออะไร?",
          "answer": "CPU: Intel Core i5 หรือ Apple M1 ขึ้นไป RAM: แนะนำ 16GB (หากโปรเจกต์ใหญ่แนะนำ 32GB) การ์ดจอ: 4GB VRAM ขึ้นไป รองรับ: Windows 10/11 และ macOS"
        },
        {
          "id": "faq_archicad_supa_3",
          "question": "License เป็นแบบเช่าใช้หรือซื้อขาด?",
          "answer": "ปัจจุบัน Archicad มีจำหน่ายทั้งรูปแบบ Subscription (เช่าใช้รายปี) และ Perpetual (ซื้อขาด) ขึ้นอยู่กับความต้องการและงบประมาณของลูกค้าครับ"
        }
      ]
    },
    "solibri": {
      "meta": {
        "slug": "solibri",
        "name": "SOLIBRI",
        "logo": "../images/Product logo/SOLIBRI.jpg",
        "homeLogo": "images/Product logo/SOLIBRI.jpg",
        "icon": "boxes",
        "pageTitle": "SOLIBRI (Model Checking & QA/QC)",
        "pageDesc": "ระบบตรวจสอบความถูกต้องและควบคุมคุณภาพโมเดล BIM (Model Checking & Clash Detection) มาตรฐาน IFC",
        "siteUrl": "https://www.solibri.com/",
        "siteLabel": "เปิดเว็บทางการ Solibri"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Solution Center (SSC)",
          "desc": "พอร์ทัลดาวน์โหลดตัวติดตั้ง Solibri Office / Site | สำหรับลูกค้าและผู้ดูแลระบบองค์กร",
          "meta": "Win / macOS",
          "url": "https://solutioncenter.solibri.com/",
          "btnLabel": "Win / macOS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://solutioncenter.solibri.com/",
          "iconType": "img",
          "iconValue": "../images/Product logo/SOLIBRI.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Anywhere (Free IFC Viewer)",
          "desc": "ดาวน์โหลดโปรแกรมเปิดดูโมเดล BIM / IFC ฟรี | สำหรับทีมงานและเจ้าของโครงการ",
          "meta": "solibri.com",
          "url": "https://www.solibri.com/solibri-anywhere",
          "btnLabel": "solibri.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.solibri.com/solibri-anywhere",
          "iconType": "text",
          "iconValue": "FREE",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Archicad-Solibri Connection Add-On",
          "desc": "ปลั๊กอินส่งโมเดลและซิงค์มุมมองปัญหาแบบ Real-time | ระหว่าง Archicad และ Solibri",
          "meta": "graphisoft.com",
          "url": "https://www.graphisoft.com/downloads/addons/solibri/",
          "btnLabel": "graphisoft.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.graphisoft.com/downloads/addons/solibri/",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/AC.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Integrations & Extensions",
          "desc": "ส่วนเสริมเชื่อมต่อ BIMcollab, Jira, BIM Track, | Autodesk Construction Cloud และ CDE",
          "meta": "solibri.com",
          "url": "https://www.solibri.com/integrations",
          "btnLabel": "solibri.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.solibri.com/integrations",
          "iconType": "text",
          "iconValue": "BCF",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_5",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ไฟล์ติดตั้ง Solibri สำรอง (เซิร์ฟเวอร์ภายใน)",
          "desc": "ลิงก์ตัวติดตั้งออฟไลน์บนเซิร์ฟเวอร์ภายในของทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "NAS",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ลงทะเบียนทดลองใช้ Solibri Office",
          "desc": "ลงทะเบียนขอรับสิทธิ์ทดลองใช้ผ่านเว็บไซต์ทางการของ Solibri",
          "meta": "",
          "url": "https://www.solibri.com/our-offerings",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.solibri.com/our-offerings",
          "iconType": "img",
          "iconValue": "../images/Product logo/SOLIBRI.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Anywhere (โปรแกรมเปิดดูโมเดล IFC ฟรี)",
          "desc": "เปิดดูโมเดล 3 มิติ วัดระยะ และตรวจเช็กรายการแก้ไข BCF ได้ฟรี",
          "meta": "",
          "url": "https://www.solibri.com/solibri-anywhere",
          "btnLabel": "ดาวน์โหลดฟรี",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.solibri.com/solibri-anywhere",
          "iconType": "text",
          "iconValue": "FREE",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือขอรับสิทธิ์และเปิดใช้งาน Solibri Trial (ไทย)",
          "desc": "เอกสารแนะนำการสมัครบัญชี Solibri Solution Center สำหรับลูกค้าใหม่",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Help Center & Official Documentation",
          "desc": "คู่มือการใช้งานอย่างเป็นทางการ ครอบคลุมการตั้งค่า Rulesets, Classification, ITO และ BCF",
          "meta": "",
          "url": "https://help.solibri.com/hc/en-us",
          "btnLabel": "เปิดศูนย์คู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://help.solibri.com/hc/en-us",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สเปคคอมพิวเตอร์ที่แนะนำ (System Requirements)",
          "desc": "สเปคฮาร์ดแวร์และระบบปฏิบัติการ Windows / macOS ที่แนะนำ",
          "meta": "",
          "url": "https://help.solibri.com/hc/en-us/articles/1500004143942-System-Requirements",
          "btnLabel": "ดูสเปคเครื่อง",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://help.solibri.com/hc/en-us/articles/1500004143942-System-Requirements",
          "iconType": "text",
          "iconValue": "SPEC",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Solibri Society & YouTube Official Tutorials",
          "desc": "คอมมูนิตี้แลกเปลี่ยน Rulesets และเพลย์ลิสต์วิดีโอสอนใช้งานจาก Solibri Inc.",
          "meta": "",
          "url": "https://society.solibri.com/",
          "btnLabel": "Solibri Society",
          "url2": "https://www.youtube.com/user/SolibriInc",
          "btnLabel2": "YouTube",
          "extraLinks": [],
          "copyUrl": "https://society.solibri.com/",
          "iconType": "text",
          "iconValue": "TRN",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และสไลด์นำเสนอ Solibri (ภาษาไทย)",
          "desc": "เอกสารแนะนำจุดเด่น Solibri Office และการเปรียบเทียบแพ็กเกจสำหรับนำเสนอลูกค้า",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "BRO",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือติดตั้งและจัดการสิทธิ์ผ่านระบบ SSC (ภาษาไทย)",
          "desc": "เอกสารคู่มือสำหรับฝ่ายสนับสนุนและลูกค้าในการผูกบัญชีและดึง License",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_solibri_1",
          "question": "Solibri Office, Solibri Site และ Solibri Anywhere แตกต่างกันอย่างไร?",
          "answer": "<strong>Solibri Office</strong> เป็นรุ่นตัวเต็มสำหรับตรวจสอบคุณภาพโมเดล (Model Checking &amp; Clash Detection) สร้างและปรับแต่งกฎ Rulesets รวมถึงตั้งค่าการถอดปริมาณ (ITO) ส่วน <strong>Solibri Site</strong> เหมาะสำหรับทีมหน้างานที่นำไฟล์ซึ่งตั้งค่าไว้แล้วมาดึงปริมาณและตรวจดูโมเดล และ <strong>Solibri Anywhere</strong> เป็นโปรแกรมเปิดดูโมเดล IFC และอ่านรายงานปัญหา BCF ได้ฟรีโดยไม่มีค่าใช้จ่าย"
        },
        {
          "id": "faq_solibri_2",
          "question": "การเชื่อมต่อโมเดลจาก Archicad หรือ Revit เข้าสู่ Solibri ทำได้อย่างไร?",
          "answer": "สามารถส่งโมเดลผ่านไฟล์มาตรฐาน <strong>IFC (OpenBIM)</strong> ได้จากซอฟต์แวร์ BIM ทุกค่าย และสำหรับผู้ใช้งาน <strong>Archicad</strong> สามารถติดตั้งปลั๊กอิน <strong>Archicad-Solibri Connection Add-On</strong> เพื่อส่งโมเดลและซิงค์ตำแหน่งกล้องของจุดที่เกิดปัญหา (Clash/Issue) ระหว่างสองโปรแกรมแบบ Real-time ได้ทันที"
        },
        {
          "id": "faq_solibri_3",
          "question": "ระบบ License ของ Solibri จัดการอย่างไร และย้ายเครื่องได้หรือไม่?",
          "answer": "จัดการผ่านระบบคลาวด์ <strong>Solibri Solution Center (SSC)</strong> โดยผู้ดูแลระบบขององค์กรสามารถกำหนดสิทธิ์ให้ผู้ใช้งานตามอีเมล (Named User) หรือแบบ Floating License ในพูลของบริษัท ผู้ใช้งานเพียงล็อกอินด้วยบัญชี Solibri บนเครื่องที่ต้องการใช้งาน (รองรับทั้ง Windows และ macOS)"
        },
        {
          "id": "faq_solibri_4",
          "question": "สเปคคอมพิวเตอร์ที่แนะนำสำหรับการใช้งาน Solibri คือเท่าไร?",
          "answer": "รองรับ Windows 10/11 (64-bit) และ macOS (รองรับทั้ง Apple Silicon M-series และ Intel) แนะนำหน่วยความจำ <strong>RAM 16 GB ขึ้นไป</strong> (สำหรับโครงการขนาดใหญ่หรือโมเดลรวมหลายอาคารแนะนำ 32–64 GB) พร้อมการ์ดจอแยกที่รองรับ OpenGL / Metal"
        }
      ]
    },
    "prota": {
      "meta": {
        "slug": "prota",
        "name": "PROTA",
        "logo": "../images/Product logo/PROTA.png",
        "homeLogo": "images/Product logo/PROTA.png",
        "icon": "building-2",
        "pageTitle": "PROTA (ProtaStructure)",
        "pageDesc": "ซอฟต์แวร์วิศวกรรม BIM สำหรับวิเคราะห์ ออกแบบ และเขียนแบบขยายโครงสร้างคอนกรีตและเหล็กอัตโนมัติ",
        "siteUrl": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture",
        "siteLabel": "เปิดหน้า Google Site"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "ProtaStructure 2026 / 2025",
          "desc": "Build 8.0.295 (เวอร์ชันล่าสุด) | รวม Structure, Details, Steel",
          "meta": "Synology NAS (Win)",
          "url": "https://app-service.synology.me:8080/sharing/FEfgzgq4M",
          "btnLabel": "Synology NAS (Win)",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/FEfgzgq4M",
          "iconType": "img",
          "iconValue": "../images/Product logo/PROTA.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "ProtaStructure 2024 (V7.0)",
          "desc": "ตัวติดตั้งเวอร์ชัน 2024 | สำหรับโครงการที่ล็อกเวอร์ชันเดิม",
          "meta": "Synology NAS (Win)",
          "url": "https://app-service.synology.me:8080/sharing/Kq0W2rTLF",
          "btnLabel": "Synology NAS (Win)",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Kq0W2rTLF",
          "iconType": "img",
          "iconValue": "../images/Product logo/PROTA.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Prota Steel Viewer 2024",
          "desc": "โปรแกรมเปิดดูโมเดลและจุดต่อเหล็ก | เวอร์ชัน 2021: sharing/zAU0XoacS",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/sXlgpDiTT",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/sXlgpDiTT",
          "iconType": "text",
          "iconValue": "ST",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Prota Steel Viewer 2021",
          "desc": "โปรแกรมเปิดดูโมเดลและจุดต่อโครงสร้างเหล็ก | สำหรับโปรเจกต์เวอร์ชัน 2021",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/zAU0XoacS",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/zAU0XoacS",
          "iconType": "text",
          "iconValue": "ST",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_5",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Prota BIM For Revit 2024",
          "desc": "ปลั๊กอินรับ-ส่งโมเดลกับ Autodesk Revit 2024 | สำหรับเวอร์ชัน 2024",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/hPuTA733h",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/hPuTA733h",
          "iconType": "text",
          "iconValue": "RVT",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_6",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Prota BIM For Revit 2023",
          "desc": "ปลั๊กอินรับ-ส่งโมเดลกับ Autodesk Revit 2023 | สำหรับเวอร์ชัน 2023",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/eC5bTULdL",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/eC5bTULdL",
          "iconType": "text",
          "iconValue": "RVT",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_7",
          "layout": "grid",
          "subsection": "ตัวติดตั้ง ProtaStructure Suite & ปลั๊กอินเชื่อมโยง BIM",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/02-prota-stucture/prota-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Prota Software Official Downloads",
          "desc": "ศูนย์ดาวน์โหลดตัวติดตั้งและอัปเดต | จากเว็บไซต์ทางการ Prota Software",
          "meta": "protasoftware.com",
          "url": "https://protasoftware.com/downloads/",
          "btnLabel": "protasoftware.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://protasoftware.com/downloads/",
          "iconType": "img",
          "iconValue": "../images/Prota DOC.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ลงทะเบียนขอทดลองใช้ ProtaStructure",
          "desc": "หน้าลงทะเบียนสร้างบัญชีผู้ใช้บนระบบของ Prota Software เพื่อขอรับสิทธิ์ทดลองใช้งาน",
          "meta": "",
          "url": "https://account.protasoftware.com/register",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://account.protasoftware.com/register",
          "iconType": "img",
          "iconValue": "../images/Product logo/PROTA.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือขั้นตอนการขอทดลองใช้ ProtaStructure (ไทย)",
          "desc": "บทความแนะนำขั้นตอนการลงทะเบียนขอรับสิทธิ์ทดลองใช้ทีละขั้นตอนบน AppliCAD Zendesk",
          "meta": "",
          "url": "https://applicadgroup.zendesk.com/hc/th/articles/15431915588249-Trial-%E0%B8%82%E0%B8%AD%E0%B8%97%E0%B8%94%E0%B8%A5%E0%B8%AD%E0%B8%87%E0%B9%83%E0%B8%8A-ProtaStructure",
          "btnLabel": "ดูขั้นตอน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://applicadgroup.zendesk.com/hc/th/articles/15431915588249-Trial-%E0%B8%82%E0%B8%AD%E0%B8%97%E0%B8%94%E0%B8%A5%E0%B8%AD%E0%B8%87%E0%B9%83%E0%B8%8A-ProtaStructure",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้งโปรแกรม ProtaStructure",
          "desc": "คู่มือการติดตั้งโปรแกรมและส่วนประกอบพื้นฐานบนระบบปฏิบัติการ Windows (Zendesk)",
          "meta": "",
          "url": "https://applicadgroup.zendesk.com/hc/th/articles/15437048835225-Install-How-to-Install-ProtaStructure",
          "btnLabel": "เปิดคู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://applicadgroup.zendesk.com/hc/th/articles/15437048835225-Install-How-to-Install-ProtaStructure",
          "iconType": "text",
          "iconValue": "INS",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "วิธี Activate License และตั้งค่า Run as Admin",
          "desc": "ขั้นตอนการเปิดใช้งาน Serial Number และการตั้งค่าสิทธิ์ผู้ดูแลระบบให้โปรแกรมทำงานสมบูรณ์",
          "meta": "",
          "url": "https://applicadgroup.zendesk.com/hc/th/articles/15437995879193-Setup-%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%81%E0%B8%B2%E0%B8%A3-Activate-License",
          "btnLabel": "วิธี Activate",
          "url2": "https://applicadgroup.zendesk.com/hc/th/articles/15437956913305-Setup-%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B1-%E0%B8%87%E0%B8%84-%E0%B8%B2%E0%B9%83%E0%B8%AB-ProtaStructure-Run-as-Administrator",
          "btnLabel2": "Run as Admin",
          "extraLinks": [],
          "copyUrl": "https://applicadgroup.zendesk.com/hc/th/articles/15437995879193-Setup-%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%81%E0%B8%B2%E0%B8%A3-Activate-License",
          "iconType": "text",
          "iconValue": "KEY",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือฝึกปฏิบัติ Hands-on & เอกสารการเรียนรู้",
          "desc": "คู่มือฝึกปฏิบัติ Hands-on (Google Drive) และเอกสารประกอบการเรียนรู้บน Synology (sHL4VhENH)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1M_mHHN7U_56HCuMJrgiDQcytW51FVraP/view",
          "btnLabel": "Hands-on PDF",
          "url2": "https://app-service.synology.me:8080/sharing/sHL4VhENH",
          "btnLabel2": "เอกสารเรียนรู้",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1M_mHHN7U_56HCuMJrgiDQcytW51FVraP/view",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และสไลด์นำเสนอ ProtaStructure 2025",
          "desc": "โบรชัวร์แนะนำโปรแกรม (tIHYYXce7) และสไลด์นำเสนอขายปี 2025 (VflQrV8iQ)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/tIHYYXce7",
          "btnLabel": "Brochure 2025",
          "url2": "https://app-service.synology.me:8080/sharing/VflQrV8iQ",
          "btnLabel2": "Presentation",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/tIHYYXce7",
          "iconType": "text",
          "iconValue": "BRO",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบฟีเจอร์ ProtaCompare & What's New",
          "desc": "ตารางเปรียบเทียบขีดความสามารถแต่ละเวอร์ชันและฟีเจอร์ใหม่บนเว็บไซต์ทางการ",
          "meta": "",
          "url": "https://protasoftware.com/products/product-comparison-table/",
          "btnLabel": "Compare Table",
          "url2": "https://cdn.protasoftware.com/documents/protastructure-2024-version-comparison.pdf",
          "btnLabel2": "PDF เปรียบเทียบ",
          "extraLinks": [],
          "copyUrl": "https://protasoftware.com/products/product-comparison-table/",
          "iconType": "text",
          "iconValue": "CMP",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_6",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สเปคคอมพิวเตอร์ที่แนะนำ & โครงสร้างหลักสูตรอบรม",
          "desc": "ความต้องการระบบฮาร์ดแวร์สำหรับ ProtaStructure Suite และโครงสร้างหลักสูตรอบรม (Zoho)",
          "meta": "",
          "url": "https://support.protasoftware.com/portal/en/kb/articles/hardware-system-requirements-for-protastructure-suite#Recommended_Hardware__System_Requirements_for_ProtaStructure_Suite_for_better_performance_of_large_models",
          "btnLabel": "System Req",
          "url2": "https://workdrive.zoho.com/folder/u03w6dc7593b3e00b49ee8fbc57c8f6dff4bc",
          "btnLabel2": "Outline Training",
          "extraLinks": [],
          "copyUrl": "https://workdrive.zoho.com/folder/u03w6dc7593b3e00b49ee8fbc57c8f6dff4bc",
          "iconType": "text",
          "iconValue": "SPEC",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_7",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เพลย์ลิสต์วิดีโอสอนใช้งาน Prota Live & Tutorials",
          "desc": "เพลย์ลิสต์วิดีโอสาธิตการใช้งานจริงและบทเรียนออนไลน์สำหรับวิศวกรโครงสร้าง",
          "meta": "",
          "url": "https://youtube.com/playlist?list=PLOlTyskhMTyZREcVB4hG4lPNUX5dAbry1",
          "btnLabel": "Prota Live",
          "url2": "https://www.youtube.com/playlist?list=PLK6L9NVEbzK-EBRMfYeRW0sSzE8YQp4AX",
          "btnLabel2": "Tutorials",
          "extraLinks": [],
          "copyUrl": "https://youtube.com/playlist?list=PLOlTyskhMTyZREcVB4hG4lPNUX5dAbry1",
          "iconType": "text",
          "iconValue": "VDO",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_8",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสารงานสัมมนา Prota Seminar 2025 & คู่มือเสริม",
          "desc": "เอกสารประกอบงานสัมมนาปี 2025 (LBC7suIut) และไฟล์เอกสารเพิ่มเติมบน Synology (Yc7HhVpVl / pj5C74cef)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/LBC7suIut",
          "btnLabel": "Seminar 2025",
          "url2": "https://app-service.synology.me:8080/sharing/Yc7HhVpVl",
          "btnLabel2": "เอกสารคู่มือ 1",
          "extraLinks": [
            {
              "label": "เอกสารคู่มือ 2",
              "url": "https://app-service.synology.me:8080/sharing/pj5C74cef"
            }
          ],
          "copyUrl": "https://app-service.synology.me:8080/sharing/LBC7suIut",
          "iconType": "text",
          "iconValue": "SEM",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_9",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เปรียบเทียบเวอร์ชัน 2025 & คลังผลงานทั่วโลก",
          "desc": "เอกสารเปรียบเทียบเวอร์ชัน 2025, สรุปฟีเจอร์ใหม่ และคลังผลงานโครงการอ้างอิงทั่วโลก",
          "meta": "",
          "url": "https://support.protasoftware.com/portal/api/kbArticles/306520000097213466/locale/en/attachments/lc5q6b55830b4df024d6682dfc302238a3886/content?portalId=edbsneff51a3817fa93c6f82be8e7ba2af11e17e042278976e04371f7d6dc28158321&inline=true",
          "btnLabel": "2025 Compare",
          "url2": "https://cdn.protasoftware.com/documents/protastructure-suite-2024-whats-new.pdf",
          "btnLabel2": "What's New PDF",
          "extraLinks": [
            {
              "label": "Projects Gallery",
              "url": "https://protasoftware.com/community/projects-gallery/"
            }
          ],
          "copyUrl": "https://protasoftware.com/community/projects-gallery/",
          "iconType": "text",
          "iconValue": "NEW",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        }
      ],
      "faq": [
        {
          "id": "faq_prota_1",
          "question": "ซื้อ ProtaStructure 1 สิทธิ์ ได้โปรแกรมอะไรบ้าง?",
          "answer": "ชุดซอฟต์แวร์มาในรูปแบบ <strong>Standalone Suite</strong> ซึ่งประกอบด้วย 3 โปรแกรมหลักครบชุด ได้แก่ <strong>1. ProtaStructure</strong> (วิเคราะห์และออกแบบโครงสร้าง 3 มิติ), <strong>2. ProtaDetails</strong> (เขียนแบบขยายคอนกรีตเสริมเหล็กและถอดปริมาณอัตโนมัติ) และ <strong>3. ProtaSteel</strong> (ออกแบบและสร้างแบบรอยต่อโครงสร้างเหล็ก)"
        },
        {
          "id": "faq_prota_2",
          "question": "License ของ ProtaStructure สามารถย้ายเครื่องคอมพิวเตอร์ได้หรือไม่?",
          "answer": "<strong>สามารถย้ายเครื่องใช้งานได้</strong> โดยใช้รูปแบบ Serial Number ที่ผูกกับอีเมลตอนสั่งซื้อ ทำงานในลักษณะ <strong>เปิดก่อน ใช้ก่อน</strong> (เมื่อปิดการใช้งานบนเครื่องแรกแล้ว สามารถเปิดใช้งานบนเครื่องที่สองได้)"
        },
        {
          "id": "faq_prota_3",
          "question": "ทำไมต้องตั้งค่าให้ ProtaStructure รันแบบ Run as Administrator?",
          "answer": "เพื่อให้โปรแกรมมีสิทธิ์อ่าน-เขียนไฟล์ฐานข้อมูลโครงการและการตรวจสอบสิทธิ์ License บน Windows ได้โดยไม่ติดข้อจำกัดสิทธิ์ผู้ใช้ ดูขั้นตอนการตั้งค่าได้ที่ <a href=\"https://applicadgroup.zendesk.com/hc/th/articles/15437956913305-Setup-%E0%B8%A7%E0%B8%B4%E0%B8%98%E0%B8%B5%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B1-%E0%B8%87%E0%B8%84-%E0%B8%B2%E0%B9%83%E0%B8%AB-ProtaStructure-Run-as-Administrator\" target=\"_blank\" style=\"color:var(--accent-color);\">คู่มือการตั้งค่า Run as Administrator</a>"
        },
        {
          "id": "faq_prota_4",
          "question": "สามารถดูบทความแก้ไขปัญหาและ FAQ ทั้งหมดของ ProtaStructure ได้ที่ไหน?",
          "answer": "สามารถเปิดดูฐานข้อมูลคำถามที่พบบ่อยภาษาไทยทั้งหมดได้ที่ศูนย์ช่วยเหลือ <a href=\"https://applicadgroup.zendesk.com/hc/th/sections/15037008505241-ProtaStructure-FAQ\" target=\"_blank\" style=\"color:var(--accent-color);\">AppliCAD Zendesk - ProtaStructure FAQ</a>"
        }
      ]
    },
    "primavera-p6": {
      "meta": {
        "slug": "primavera-p6",
        "name": "PRIMAVERA P6",
        "logo": "../images/Product logo/PRIMAVARA P6.png",
        "homeLogo": "images/Product logo/PRIMAVARA P6.png",
        "icon": "calendar-days",
        "pageTitle": "PRIMAVERA P6",
        "pageDesc": "ซอฟต์แวร์มาตรฐานสากลสำหรับวางแผน บริหารโครงการก่อสร้าง ติดตามทรัพยากร และวิเคราะห์ความเสี่ยง",
        "siteUrl": "https://sites.google.com/view/poducts-aec3d-tools/04-primavera",
        "siteLabel": "เปิดหน้า Google Site"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสาร Request Install Primavera P6",
          "desc": "แบบฟอร์มให้ลูกค้าเซ็นรับทราบเงื่อนไข | ก่อนดำเนินการติดต่อลงโปรแกรม",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/SGrt431NM",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/SGrt431NM",
          "iconType": "text",
          "iconValue": "REQ",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Primavera P6 Installer (ติดต่อ Support)",
          "desc": "รบกวนขอข้อมูลไฟล์ติดตั้งผ่านทางทีม Support | หลังลูกค้าลงนามเอกสาร Request แล้ว",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "support.ci3d@applicadthai.com",
          "iconType": "img",
          "iconValue": "../images/Product logo/PRIMAVARA P6.png",
          "iconColor": "icon-blue",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์ (ขอผ่าน Support)"
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Oracle Software Delivery Cloud",
          "desc": "พอร์ทัลทางการของ Oracle (eDelivery) | สำหรับดาวน์โหลดชุดติดตั้งด้วยบัญชี Oracle",
          "meta": "edelivery.oracle.com",
          "url": "https://edelivery.oracle.com/",
          "btnLabel": "edelivery.oracle.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://edelivery.oracle.com/",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/P6.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสารขอทดลองใช้งาน Primavera P6 (ติดต่อ Support)",
          "desc": "ติดต่อขอรับสิทธิ์และไฟล์ทดลองใช้ผ่านทีม Support CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "img",
          "iconValue": "../images/Product logo/PRIMAVARA P6.png",
          "iconColor": "icon-blue",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ดาวน์โหลดชุดทดลองใช้ผ่าน Oracle eDelivery",
          "desc": "ลงทะเบียนบัญชี Oracle Account เพื่อดาวน์โหลดชุดทดสอบแบบ Standalone",
          "meta": "",
          "url": "https://edelivery.oracle.com/",
          "btnLabel": "Oracle eDelivery",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://edelivery.oracle.com/",
          "iconType": "text",
          "iconValue": "ORC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สเปคคอมพิวเตอร์ที่แนะนำ (System Requirements)",
          "desc": "เอกสารความต้องการของระบบสำหรับติดตั้งใช้งาน Primavera P6 (Synology NAS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/2iF0hpod6",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/2iF0hpod6",
          "iconType": "text",
          "iconValue": "SPEC",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Outline Training หลักสูตรอบรม Primavera P6",
          "desc": "รายละเอียดโครงสร้างหลักสูตรฝึกอบรมการใช้งาน Primavera P6 (Synology NAS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/85a1PNERl",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/85a1PNERl",
          "iconType": "text",
          "iconValue": "TRN",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และสไลด์นำเสนอ Primavera P6",
          "desc": "เอกสารโบรชัวร์และสไลด์นำเสนอจากหน้า Google Site (91QUMriQO / UgksUuPt9)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/91QUMriQO",
          "btnLabel": "Brochure 1",
          "url2": "https://app-service.synology.me:8080/sharing/UgksUuPt9",
          "btnLabel2": "Brochure 2",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/91QUMriQO",
          "iconType": "text",
          "iconValue": "BRO",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เพลย์ลิสต์วิดีโอสอนใช้งาน Primavera P6 (YouTube)",
          "desc": "เพลย์ลิสต์วิดีโอแนะนำการใช้งาน Primavera P6 บนช่อง YouTube ของทีม",
          "meta": "",
          "url": "https://youtube.com/playlist?list=PLOlTyskhMTyaAlYCOpVkdnKSg9egGK2bo",
          "btnLabel": "ดูวิดีโอ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://youtube.com/playlist?list=PLOlTyskhMTyaAlYCOpVkdnKSg9egGK2bo",
          "iconType": "text",
          "iconValue": "VDO",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการใช้งานฉบับทางการ (Oracle Help Center)",
          "desc": "คู่มือการใช้งานและคู่มือผู้ดูแลระบบฉบับทางการจาก Oracle (ทุกเวอร์ชัน)",
          "meta": "",
          "url": "https://docs.oracle.com/en/industries/construction-engineering/primavera-p6/index.html",
          "btnLabel": "Oracle Docs",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://docs.oracle.com/en/industries/construction-engineering/primavera-p6/index.html",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_6",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสารประกอบการเรียน & ตารางเปรียบเทียบฟีเจอร์ P6",
          "desc": "รออัปเดตลิงก์เอกสารประกอบการเรียนและตารางเปรียบเทียบ P6",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-dark",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_primavera-p6_1",
          "question": "ทำไมต้องให้ลูกค้าเซ็นเอกสาร Request Install ก่อนติดตั้ง Primavera P6?",
          "answer": "เนื่องจากซอฟต์แวร์ <strong>Oracle Primavera P6</strong> ไม่มีระบบ Activate ล็อกคีย์หรือจำกัดสิทธิ์การใช้งานผ่าน User อัตโนมัติภายในตัวโปรแกรม ดังนั้นเพื่อป้องกันความผิดพลาดด้านจำนวนสิทธิ์ตามสัญญา ลูกค้าจึงต้องลงนามในเอกสาร <strong>Request Install Primavera P6</strong> เพื่อรับทราบเงื่อนไขก่อนที่ทีม Support จะดำเนินการส่งไฟล์และติดตั้งให้"
        },
        {
          "id": "faq_primavera-p6_2",
          "question": "หากต้องการไฟล์ติดตั้ง Primavera P6 ต้องติดต่อช่องทางใด?",
          "answer": "ให้ดาวน์โหลดแบบฟอร์ม <strong>Request Install</strong> จากหมวด <strong>ดาวน์โหลด (Install)</strong> ส่งให้ลูกค้าลงนาม จากนั้นติดต่อขอรับชุดติดตั้งผ่านทีม <strong>Technical Support CI-3D</strong> โทร <strong>+66 90 198 6308</strong> หรืออีเมล <a href=\"mailto:support.ci3d@applicadthai.com\" style=\"color:var(--accent-color);\">support.ci3d@applicadthai.com</a>"
        },
        {
          "id": "faq_primavera-p6_3",
          "question": "การติดตั้ง Primavera P6 แบบใช้งานคนเดียว (Standalone) ใช้ฐานข้อมูลอะไร?",
          "answer": "สำหรับการใช้งานแบบ Standalone บนเครื่องคอมพิวเตอร์ทั่วไป สามารถเลือกติดตั้งฐานข้อมูลแบบ <strong>P6 Pro Standalone (SQLite)</strong> ซึ่งติดตั้งและตั้งค่ารหัสผ่านผู้ดูแลได้ทันทีโดยไม่ต้องตั้งเซิร์ฟเวอร์ Oracle Database แยก"
        }
      ]
    },
    "render": {
      "meta": {
        "slug": "render",
        "name": "RENDER",
        "logo": "../images/Product logo/RENDER.jpg",
        "homeLogo": "images/Product logo/RENDER.jpg",
        "icon": "image",
        "pageTitle": "RENDER (Visualization Suite)",
        "pageDesc": "ชุดซอฟต์แวร์เรนเดอร์ภาพนิ่ง แอนิเมชัน และ VR ระดับ Photorealistic (Twinmotion, D5, Lumion, Chaos)",
        "siteUrl": "https://sites.google.com/view/poducts-aec3d-tools/03-render",
        "siteLabel": "เปิดหน้า Google Site"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "Twinmotion & BIM Exporter Plugins (จาก Google Site 03 RENDER)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/03-render/render-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Twinmotion (EpicInstaller)",
          "desc": "EpicInstaller-15.17.1 ตัวติดตั้งหลัก | สำรอง: sharing/rc0S7gq6d",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/uBhx08A1D",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/uBhx08A1D",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/EP2/Twinmotion.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "Twinmotion & BIM Exporter Plugins (จาก Google Site 03 RENDER)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/03-render/render-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Twinmotion (ลิงก์สำรอง Synology)",
          "desc": "ตัวติดตั้งจากหน้า Render Downloads | Synology: sharing/rc0S7gq6d",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/rc0S7gq6d",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/rc0S7gq6d",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/EP2/Twinmotion.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "Twinmotion & BIM Exporter Plugins (จาก Google Site 03 RENDER)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/03-render/render-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Datasmith Exporter for Archicad",
          "desc": "ปลั๊กอินซิงค์โมเดลจาก Archicad | เข้าสู่ Twinmotion แบบ Direct Link",
          "meta": "twinmotion.com",
          "url": "https://www.twinmotion.com/en-US/plugins/archicad",
          "btnLabel": "twinmotion.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.twinmotion.com/en-US/plugins/archicad",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/AC.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "Twinmotion & BIM Exporter Plugins (จาก Google Site 03 RENDER)",
          "subsectionLink": "https://sites.google.com/view/poducts-aec3d-tools/03-render/render-downloads",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "Datasmith Exporter for Revit",
          "desc": "ปลั๊กอินซิงค์โมเดลจาก Autodesk Revit | เข้าสู่ Twinmotion แบบ Direct Link",
          "meta": "twinmotion.com",
          "url": "https://www.twinmotion.com/en-US/plugins/revit",
          "btnLabel": "twinmotion.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.twinmotion.com/en-US/plugins/revit",
          "iconType": "text",
          "iconValue": "RVT",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_5",
          "layout": "grid",
          "subsection": "ลิงก์ดาวน์โหลดทางการของซอฟต์แวร์เรนเดอร์อื่นในหมวด RENDER",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "D5 Render & LiveSync Plugins",
          "desc": "ดาวน์โหลดตัวติดตั้ง D5 Render 3.0 | จากเว็บไซต์ทางการ d5render.com",
          "meta": "Official Download",
          "url": "https://www.d5render.com/download",
          "btnLabel": "Official Download",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.d5render.com/download",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/D5.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_6",
          "layout": "grid",
          "subsection": "ลิงก์ดาวน์โหลดทางการของซอฟต์แวร์เรนเดอร์อื่นในหมวด RENDER",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Lumion Pro",
          "desc": "ดาวน์โหลดผ่านบัญชี Lumion Account | บนเว็บไซต์ทางการ lumion.com",
          "meta": "Official Portal",
          "url": "https://lumion.com/free-trial",
          "btnLabel": "Official Portal",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://lumion.com/free-trial",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/Lumion.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_7",
          "layout": "grid",
          "subsection": "ลิงก์ดาวน์โหลดทางการของซอฟต์แวร์เรนเดอร์อื่นในหมวด RENDER",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Chaos Enscape & V-Ray",
          "desc": "ดาวน์โหลดตัวติดตั้ง Enscape และ V-Ray | จากเว็บไซต์ทางการ Chaos",
          "meta": "chaos.com",
          "url": "https://www.chaos.com/enscape",
          "btnLabel": "chaos.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.chaos.com/enscape",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/EP2/Enscape.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_8",
          "layout": "grid",
          "subsection": "ลิงก์ดาวน์โหลดทางการของซอฟต์แวร์เรนเดอร์อื่นในหมวด RENDER",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Chaos V-Ray 7",
          "desc": "ปลั๊กอินเรนเดอร์ Photorealistic ระดับอุตสาหกรรม | SketchUp, Revit, Rhino, 3ds Max",
          "meta": "chaos.com/vray",
          "url": "https://www.chaos.com/vray",
          "btnLabel": "chaos.com/vray",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.chaos.com/vray",
          "iconType": "text",
          "iconValue": "VR7",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_9",
          "layout": "grid",
          "subsection": "ลิงก์ดาวน์โหลดทางการของซอฟต์แวร์เรนเดอร์อื่นในหมวด RENDER",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Chaos Corona 12",
          "desc": "ซอฟต์แวร์เรนเดอร์ High-end Photorealism | สำหรับ 3ds Max และ Cinema 4D",
          "meta": "chaos.com/corona",
          "url": "https://www.chaos.com/corona",
          "btnLabel": "chaos.com/corona",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.chaos.com/corona",
          "iconType": "text",
          "iconValue": "CRN",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Twinmotion Community & Trial (Epic Games)",
          "desc": "ดาวน์โหลดและทดลองใช้งานผ่าน Epic Games Launcher ด้วยบัญชี Epic Account",
          "meta": "",
          "url": "https://www.twinmotion.com/en-US/download",
          "btnLabel": "หน้าดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.twinmotion.com/en-US/download",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/EP2/Twinmotion.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "D5 Render (Community Free & 14-Day Pro Trial)",
          "desc": "ดาวน์โหลดเวอร์ชันฟรีหรือขอรับสิทธิ์ทดลองใช้ฟีเจอร์ D5 Pro 14 วันจากเว็บไซต์ทางการ",
          "meta": "",
          "url": "https://www.d5render.com/download",
          "btnLabel": "หน้าดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.d5render.com/download",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/D5.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Lumion Pro (ทดลองใช้งาน 14 วัน)",
          "desc": "ลงทะเบียนขอรับสิทธิ์ทดลองใช้งาน Lumion Pro 14 วันผ่านเว็บไซต์ทางการ Lumion",
          "meta": "",
          "url": "https://lumion.com/free-trial",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://lumion.com/free-trial",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/Lumion.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Chaos Enscape (14 วัน) & Chaos V-Ray (30 วัน)",
          "desc": "ลงทะเบียนทดลองใช้งานปลั๊กอินเรนเดอร์ด้วยบัญชี Chaos Account บนเว็บไซต์ทางการ",
          "meta": "",
          "url": "https://www.chaos.com/enscape",
          "btnLabel": "Enscape Trial",
          "url2": "https://www.chaos.com/vray",
          "btnLabel2": "V-Ray Trial",
          "extraLinks": [],
          "copyUrl": "https://www.chaos.com/enscape",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/EP2/Enscape.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้งโปรแกรม Twinmotion",
          "desc": "คู่มือการติดตั้ง Epic Games Launcher และ Twinmotion บน Synology NAS",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/h44VSUeuk",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/h44VSUeuk",
          "iconType": "text",
          "iconValue": "INS",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสารนำเสนอ Twinmotion (Canva Presentation)",
          "desc": "สไลด์นำเสนอจุดเด่นและฟีเจอร์ของ Twinmotion สำหรับฝ่ายขาย",
          "meta": "",
          "url": "https://www.canva.com/design/DAGP3EjHCQo/7JBibmy3m8AFHlBCrKKZ0w/edit",
          "btnLabel": "เปิดสไลด์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.canva.com/design/DAGP3EjHCQo/7JBibmy3m8AFHlBCrKKZ0w/edit",
          "iconType": "text",
          "iconValue": "PPT",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Twinmotion Brochure (โบรชัวร์แนะนำผลิตภัณฑ์)",
          "desc": "ไฟล์โบรชัวร์บน Zoho WorkDrive และ Synology NAS (UgksUuPt9)",
          "meta": "",
          "url": "https://workdrive.zoho.com/folder/cwc2r10556950ec734560a8be63caa0819e0f",
          "btnLabel": "Zoho Folder",
          "url2": "https://app-service.synology.me:8080/sharing/UgksUuPt9",
          "btnLabel2": "Synology",
          "extraLinks": [],
          "copyUrl": "https://workdrive.zoho.com/folder/cwc2r10556950ec734560a8be63caa0819e0f",
          "iconType": "text",
          "iconValue": "BRO",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Outline Training หลักสูตรอบรม Twinmotion",
          "desc": "รายละเอียดหัวข้อการฝึกอบรมการใช้งาน Twinmotion (Zoho WorkDrive)",
          "meta": "",
          "url": "https://workdrive.zoho.com/folder/u03w69420511549f440aeafdce7fa534bbd86",
          "btnLabel": "เปิดโฟลเดอร์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://workdrive.zoho.com/folder/u03w69420511549f440aeafdce7fa534bbd86",
          "iconType": "text",
          "iconValue": "TRN",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สเปคคอมพิวเตอร์ที่แนะนำ (System Requirements)",
          "desc": "ข้อมูลสเปคเครื่องจากเว็บทางการ (รออัปเดตลิงก์ไฟล์ Zoho ภายใน)",
          "meta": "",
          "url": "https://dev.epicgames.com/documentation/en-us/twinmotion/hardware-and-software-specifications-for-twinmotion",
          "btnLabel": "สเปคทางการ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://dev.epicgames.com/documentation/en-us/twinmotion/hardware-and-software-specifications-for-twinmotion",
          "iconType": "text",
          "iconValue": "SPEC",
          "iconColor": "icon-purple",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์ภายใน"
        },
        {
          "id": "docs_6",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบฟีเจอร์ Twinmotion",
          "desc": "รออัปเดตลิงก์ตารางเปรียบเทียบฟีเจอร์ Twinmotion จากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "CMP",
          "iconColor": "icon-dark",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        },
        {
          "id": "docs_7",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "วิดีโอ Twinmotion Tick Tips & Twinmotion Live",
          "desc": "รวมคลิปเทคนิคการใช้งานบน YouTube (รออัปเดตลิงก์เพลย์ลิสต์ภายใน)",
          "meta": "",
          "url": "https://www.youtube.com/@Twinmotion/playlists",
          "btnLabel": "YouTube ทางการ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.youtube.com/@Twinmotion/playlists",
          "iconType": "text",
          "iconValue": "VDO",
          "iconColor": "icon-dark",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        },
        {
          "id": "docs_8",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือและโบรชัวร์ภาษาไทย (D5 / Lumion / Chaos)",
          "desc": "รออัปเดตลิงก์โบรชัวร์และคู่มือภาษาไทยของ D5, Lumion และ Chaos",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-dark",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_render_1",
          "question": "การสั่งซื้อและเปิดใช้งาน License ของ Twinmotion ต้องใช้ข้อมูลใดของลูกค้า?",
          "answer": "ใช้ <strong>อีเมลที่ผูกกับบัญชี Epic Account</strong> ของลูกค้าในการสั่งซื้อ โดยสิทธิ์ License จะผูกเข้ากับ Account Email ของลูกค้าโดยอัตโนมัติ และสามารถย้ายเครื่องใช้งานได้ทันทีเพียง Login บัญชีดังกล่าวผ่าน Epic Games Launcher"
        },
        {
          "id": "faq_render_2",
          "question": "Twinmotion เชื่อมต่อกับโมเดล Archicad หรือ Revit อย่างไร?",
          "answer": "ใช้ปลั๊กอิน <strong>Datasmith Exporter</strong> (มีให้ดาวน์โหลดในหมวด <strong>ดาวน์โหลด (Install)</strong> ทั้งสำหรับ Archicad และ Revit) เพื่อซิงค์โมเดล 3 มิติและวัสดุแบบ Direct Link เข้าสู่ Twinmotion ได้ในคลิกเดียว"
        },
        {
          "id": "faq_render_3",
          "question": "หากลูกค้าต้องการซอฟต์แวร์เรนเดอร์ตัวอื่น เช่น D5 Render, Lumion, Enscape หรือ V-Ray มีข้อมูลเวอร์ชันอย่างไร?",
          "answer": "จากฐานข้อมูลซอฟต์แวร์ปี 2026 ของทีม: <strong>D5 Render (v3.0)</strong> เด่นด้าน AI Ray-tracing &amp; Asset Cloud, <strong>Lumion Pro (v2026.0)</strong> เด่นด้านความเร็วและคลังสภาพแวดล้อมขนาดใหญ่, <strong>Enscape (v4.2)</strong> เด่นด้านปลั๊กอิน Real-time Sync ในตัวโปรแกรม BIM และ <strong>V-Ray (v7)</strong> เด่นด้านคุณภาพแสงและวัสดุระดับ High-end Photorealistic"
        }
      ]
    },
    "gstarcad": {
      "meta": {
        "slug": "gstarcad",
        "name": "GSTARCAD",
        "logo": "../images/Product logo/GSTARCAD.png",
        "homeLogo": "images/Product logo/GSTARCAD.png",
        "icon": "pen-tool",
        "pageTitle": "GSTARCAD",
        "pageDesc": "ซอฟต์แวร์เขียนแบบ 2D/3D CAD และ BIM ประสิทธิภาพสูง พร้อมชุด GstarADC, Mechanical และ APP.AI+",
        "siteUrl": "https://sites.google.com/view/thaigstarcadtools/gstarcad-home",
        "siteLabel": "เปิดหน้า Google Site"
      },
      "overview": [],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2027 (Windows)",
          "desc": "SP1 : Build 260627 (64-bit) | เวอร์ชันล่าสุด แนะนำสำหรับติดตั้งใหม่",
          "meta": "Windows 64-bit",
          "url": "https://load.applicadglobal.com/sharing/h2CXwawX5",
          "btnLabel": "Windows 64-bit",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/h2CXwawX5",
          "iconType": "img",
          "iconValue": "../images/Product logo/GSTARCAD.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2027 (macOS)",
          "desc": "SP1 : Build 20260731 | รองรับชิป Apple M1 ขึ้นไป (macOS 14–15)",
          "meta": "macOS",
          "url": "https://load.applicadglobal.com/sharing/VfPZ5Rm9v",
          "btnLabel": "macOS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/VfPZ5Rm9v",
          "iconType": "img",
          "iconValue": "../images/Product logo/GSTARCAD.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2027 (Linux)",
          "desc": "ตัวติดตั้งสำหรับระบบปฏิบัติการ Linux | AppliCAD Global Server",
          "meta": "Linux",
          "url": "https://load.applicadglobal.com/sharing/r8bfQrvca",
          "btnLabel": "Linux",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/r8bfQrvca",
          "iconType": "img",
          "iconValue": "../images/Product logo/GSTARCAD.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2026 (Windows)",
          "desc": "SP4 : Build 26.4 (64-bit) | ตัวติดตั้งหลักเวอร์ชัน 2026",
          "meta": "Windows 64-bit",
          "url": "https://load.applicadglobal.com/sharing/y3ecjIbWx",
          "btnLabel": "Windows 64-bit",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/y3ecjIbWx",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/Gs.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_5",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2026 (macOS)",
          "desc": "SP1 : Build 26.1.3 | รองรับชิป Apple M1 ขึ้นไป (macOS 14–15)",
          "meta": "macOS",
          "url": "https://load.applicadglobal.com/sharing/UVi1llr2d",
          "btnLabel": "macOS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/UVi1llr2d",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/Gs.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_6",
          "layout": "grid",
          "subsection": "ตัวติดตั้งหลัก GstarCAD 2027 & 2026 (Windows / macOS / Linux)",
          "subsectionLink": "https://sites.google.com/view/thaigstarcadtools/gstarcad",
          "subsectionLinkText": "ดูหน้ารวมบน Google Site",
          "title": "GstarCAD 2025 SP2 (และเวอร์ชันเก่า)",
          "desc": "v2025: tZot83KDe / v2024: BnfYeOtWy | รวมเวอร์ชัน 2015–2025 บน Google Site",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/tZot83KDe",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/tZot83KDe",
          "iconType": "text",
          "iconValue": "OLD",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_7",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "GstarADC 2027 Standard",
          "desc": "GstarAEC Design Collection (STD) | รวม GstarCAD Standard + GstarBIM LT",
          "meta": "Windows 64-bit",
          "url": "https://load.applicadglobal.com/sharing/46IiQaEST",
          "btnLabel": "Windows 64-bit",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/46IiQaEST",
          "iconType": "text",
          "iconValue": "ADC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_8",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "GstarADC 2027 Professional",
          "desc": "GstarAEC Design Collection (PRO) | รวม GstarCAD Professional + GstarBIM LT",
          "meta": "Windows 64-bit",
          "url": "https://load.applicadglobal.com/sharing/zA1EnFEBm",
          "btnLabel": "Windows 64-bit",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/zA1EnFEBm",
          "iconType": "text",
          "iconValue": "ADC",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_9",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "APP.AI+ GstarCAD (v1.7.4.0)",
          "desc": "ปลั๊กอิน AI ช่วยเขียนแบบอัจฉริยะ | รองรับ GstarCAD 2026, 2027, ADC 2027",
          "meta": "Google Drive",
          "url": "https://drive.google.com/file/d/19yIJtFBClvRDzi3Z32e6T9hi-EHa2zLj/view?usp=sharing",
          "btnLabel": "Google Drive",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/19yIJtFBClvRDzi3Z32e6T9hi-EHa2zLj/view?usp=sharing",
          "iconType": "text",
          "iconValue": "AI+",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_10",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "GstarCAD Mechanical 2026",
          "desc": "SP0 : Build 20251210 | สำหรับงานเขียนแบบวิศวกรรมเครื่องกล",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/TZRFbZAQm",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/TZRFbZAQm",
          "iconType": "text",
          "iconValue": "MECH",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_11",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "GstarBIM 2027 PRO & LT",
          "desc": "PRO: 2uISzmEC6 / LT: vErV5fIL0 | D5 Plugin: sharing/HuKghWUGx",
          "meta": "Synology NAS",
          "url": "https://app-service.synology.me:8080/sharing/2uISzmEC6",
          "btnLabel": "Synology NAS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/2uISzmEC6",
          "iconType": "text",
          "iconValue": "BIM",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_12",
          "layout": "grid",
          "subsection": "ชุดซอฟต์แวร์เฉพาะทางและปลั๊กอินเสริม (GstarADC, GstarBIM, Mechanical & APP.AI+)",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "CADprofi (2020–2027)",
          "desc": "ปลั๊กอินเขียนแบบงานระบบ MEP & เครื่องกล | ดูตัวติดตั้งและตรวจสอบ License บน Site",
          "meta": "Google Site",
          "url": "https://sites.google.com/view/thaigstarcadtools/cadprofi",
          "btnLabel": "Google Site",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/thaigstarcadtools/cadprofi",
          "iconType": "img",
          "iconValue": "../images/Logo BIM/Profi.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ทดลองใช้ GstarCAD 2027 / 2026 ฟรี 30 วัน",
          "desc": "ใช้ไฟล์ตัวติดตั้งหลักเปิดโหมดทดลองใช้งานฟรี 30 วันได้ทันทีโดยไม่ต้องใช้คีย์",
          "meta": "",
          "url": "https://load.applicadglobal.com/sharing/h2CXwawX5",
          "btnLabel": "ดาวน์โหลด v2027",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://load.applicadglobal.com/sharing/h2CXwawX5",
          "iconType": "img",
          "iconValue": "../images/Product logo/GSTARCAD.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ศูนย์ดาวน์โหลดทดลองใช้ (Gstarsoft & AppliCAD)",
          "desc": "หน้าดาวน์โหลดตัวติดตั้งทดลองใช้จาก GstarCAD Global และระบบบริการลูกค้า AppliCAD",
          "meta": "",
          "url": "https://www.gstarcad.net/download/",
          "btnLabel": "gstarcad.net",
          "url2": "https://cs.applicadthai.com/",
          "btnLabel2": "AppliCAD Support",
          "extraLinks": [],
          "copyUrl": "https://www.gstarcad.net/download/",
          "iconType": "text",
          "iconValue": "WEB",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือติดตั้ง Activate & คืนสิทธิ์ GstarCAD 2027/2026",
          "desc": "ขั้นตอนการติดตั้งและลงทะเบียน/คืนสิทธิ์ v2027 (Google Drive) และ v2026 Windows (5KB48CmEg)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1L3ktRbqjUKWOKp0g2MnKiU7eYhMELOy8/view?usp=sharing",
          "btnLabel": "คู่มือ v2027",
          "url2": "https://app-service.synology.me:8080/sharing/5KB48CmEg",
          "btnLabel2": "คู่มือ v2026",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1L3ktRbqjUKWOKp0g2MnKiU7eYhMELOy8/view?usp=sharing",
          "iconType": "text",
          "iconValue": "INS",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือติดตั้งและตั้งค่า Network License (GNLM V26)",
          "desc": "คู่มือติดตั้ง GNLM V26 (2TPvridb6) และการตั้งค่า Network License สำหรับองค์กร (tUAtJZ6RC)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/2TPvridb6",
          "btnLabel": "Install GNLM",
          "url2": "https://app-service.synology.me:8080/sharing/tUAtJZ6RC",
          "btnLabel2": "Config GNLM",
          "extraLinks": [],
          "copyUrl": "https://app-service.synology.me:8080/sharing/2TPvridb6",
          "iconType": "text",
          "iconValue": "NET",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือภาษาไทย User Guide 2026 & แบบฝึกหัด 2D/3D",
          "desc": "คู่มือภาษาไทย v2026 (Xx0rIK1kD), แบบฝึกหัด Hands-on 2D (qyuUR98IJ) และ 3D (7GmCgkfeS)",
          "meta": "",
          "url": "https://app-service.synology.me:8080/sharing/Xx0rIK1kD",
          "btnLabel": "User Guide TH",
          "url2": "https://app-service.synology.me:8080/sharing/qyuUR98IJ",
          "btnLabel2": "Hands-on 2D",
          "extraLinks": [
            {
              "label": "Hands-on 3D",
              "url": "https://app-service.synology.me:8080/sharing/7GmCgkfeS"
            }
          ],
          "copyUrl": "https://app-service.synology.me:8080/sharing/Xx0rIK1kD",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์ GstarCAD 2027, ฟีเจอร์ใหม่ & สเปคเครื่อง",
          "desc": "โบรชัวร์แนะนำ GstarCAD 2027, สรุปฟีเจอร์ใหม่ และสเปคคอมพิวเตอร์ที่แนะนำ",
          "meta": "",
          "url": "https://drive.google.com/file/d/1rIPTEMctqwY_frDmvshWz9fC0J4_pSZj/view?usp=sharing",
          "btnLabel": "Brochure",
          "url2": "https://drive.google.com/file/d/1S8v5ginqZOUmAA-n1CY7o85hOSS7FhZl/view?usp=sharing",
          "btnLabel2": "What's New",
          "extraLinks": [
            {
              "label": "System Req",
              "url": "https://drive.google.com/file/d/1Wdv7B_vRR3OoAo_qkrllH6GMXe3UEw2n/view?usp=sharing"
            }
          ],
          "copyUrl": "https://drive.google.com/file/d/1rIPTEMctqwY_frDmvshWz9fC0J4_pSZj/view?usp=sharing",
          "iconType": "text",
          "iconValue": "BRO",
          "iconColor": "icon-orange",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบรุ่น GstarCAD 2027 & AutoCAD",
          "desc": "เอกสารเปรียบเทียบรุ่นย่อยของ GstarCAD และเปรียบเทียบกับ AutoCAD 2027 / เวอร์ชัน 2015–2027",
          "meta": "",
          "url": "https://drive.google.com/file/d/1tCHOC4G_WOQd2FpgDgKA-Ye72rR_gaaQ/view?usp=drive_link",
          "btnLabel": "STD vs PRO",
          "url2": "https://drive.google.com/file/d/1VEoTheLyfWUfK90ezNGeDTUPPN9V4b3A/view?usp=sharing",
          "btnLabel2": "vs AutoCAD",
          "extraLinks": [
            {
              "label": "2015–2027",
              "url": "https://drive.google.com/file/d/1lbv86aTVH3XHm88G_jzcKx_xEufrxrl0/view?usp=sharing"
            }
          ],
          "copyUrl": "https://drive.google.com/file/d/1VEoTheLyfWUfK90ezNGeDTUPPN9V4b3A/view?usp=sharing",
          "iconType": "text",
          "iconValue": "CMP",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_6",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "สไลด์นำเสนอฝ่ายขาย GstarCAD 2027 (CON & MFG)",
          "desc": "Presentation สำหรับนำเสนอลูกค้ากลุ่มงานก่อสร้าง (CON) และโรงงานอุตสาหกรรม (MFG)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1ouzMUcxB0mp3TUZ0WywRHNzb3Pcic5Jz/view?usp=sharing",
          "btnLabel": "สไลด์ CON",
          "url2": "https://drive.google.com/file/d/1tNTFJ8__QcSc3Qr5XJ-XkozVvFj8FK-c/view?usp=sharing",
          "btnLabel2": "สไลด์ MFG",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1ouzMUcxB0mp3TUZ0WywRHNzb3Pcic5Jz/view?usp=sharing",
          "iconType": "text",
          "iconValue": "PPT",
          "iconColor": "icon-purple",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_7",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และคู่มือติดตั้งปลั๊กอิน APP.AI+ GstarCAD",
          "desc": "สื่อส่งเสริมการขายและคู่มือติดตั้งปลั๊กอิน AI สำหรับทีมขายและซัพพอร์ต",
          "meta": "",
          "url": "https://drive.google.com/file/d/19Zhnp0ZTqDiQsMHBmzt93TQdWDouo_qE/view?usp=sharing",
          "btnLabel": "Brochure AI+",
          "url2": "https://drive.google.com/file/d/1ggvaHISAuSmbBNUoioPky1EidIpEEXYL/view?usp=sharing",
          "btnLabel2": "คู่มือติดตั้ง",
          "extraLinks": [
            {
              "label": "5 คำถามฝ่ายขาย",
              "url": "https://drive.google.com/file/d/15Na24UxzeCIKQ8yzY4JGpT1sJ4NjoJg9/view?usp=sharing"
            }
          ],
          "copyUrl": "https://drive.google.com/file/d/19Zhnp0ZTqDiQsMHBmzt93TQdWDouo_qE/view?usp=sharing",
          "iconType": "text",
          "iconValue": "AI+",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        }
      ],
      "faq": [
        {
          "id": "faq_gstarcad_1",
          "question": "GstarCAD Standard, GstarCAD Professional และ GstarBIM แตกต่างกันอย่างไร?",
          "answer": "<strong>GstarCAD Standard</strong> เหมาะสำหรับงานเขียนแบบ 2D มาตรฐาน, <strong>GstarCAD Professional</strong> เพิ่มเครื่องมือเขียนแบบ 3D, การรองรับ API และการพัฒนาระบบเสริม ส่วน <strong>GstarBIM</strong> เป็นซอฟต์แวร์ BIM สำหรับสร้างโมเดลอาคารอัจฉริยะ พร้อมจัดทำแบบก่อสร้าง ตารางรายการ (Schedule) และถอดปริมาณ BOQ จากโมเดลเดียว"
        },
        {
          "id": "faq_gstarcad_2",
          "question": "GstarADC (GstarAEC Design Collection) คือโปรแกรมอะไร มีกี่รุ่น และลงทะเบียนอย่างไร?",
          "answer": "<strong>GstarADC (GstarAEC Design Collection)</strong> คือแพ็กเกจที่รวม <strong>GstarCAD + GstarBIM LT</strong> เข้าไว้ด้วยกันในตัวติดตั้งเดียว มี 2 รุ่นคือ <strong>GstarADC Standard</strong> (GstarCAD Standard + GstarBIM LT) และ <strong>GstarADC Professional</strong> (GstarCAD Professional + GstarBIM LT) โดยสามารถลงทะเบียน Activate ด้วย <strong>Serial Number เดียวร่วมกันได้ทั้ง 2 โปรแกรม</strong>"
        },
        {
          "id": "faq_gstarcad_3",
          "question": "โปรแกรม APP.AI+ GstarCAD คืออะไร รองรับเวอร์ชันไหน และต่างจาก Public AI อย่างไร?",
          "answer": "<strong>APP.AI+ GstarCAD</strong> คือปลั๊กอินเสริมด้าน AI ที่ช่วยให้เขียนแบบและจัดการข้อมูล CAD ได้รวดเร็วขึ้น รองรับ 3 เวอร์ชันคือ <strong>GstarCAD 2026, GstarCAD 2027 และ GstarADC 2027</strong> จุดเด่นที่ต่างจาก Public AI คือเป็น AI เฉพาะทางที่เข้าใจโครงสร้างไฟล์ Drawing ทำงานร่วมกับ GstarCAD ได้โดยตรง และมีระบบควบคุมความปลอดภัยไม่ให้ข้อมูลแบบก่อสร้างรั่วไหลออกนอกองค์กร"
        }
      ]
    },
    "idea-statica": {
      "meta": {
        "slug": "idea-statica",
        "name": "IDEA STATICA",
        "logo": "../images/Product logo/IDEA STATICA.jpg",
        "homeLogo": "images/Product logo/IDEA STATICA.jpg",
        "icon": "network",
        "pageTitle": "IDEA STATICA",
        "pageDesc": "ซอฟต์แวร์วิเคราะห์และออกแบบจุดต่อโครงสร้างเหล็กและชิ้นส่วนคอนกรีตด้วยเทคโนโลยี CBFEM",
        "siteUrl": "",
        "siteLabel": "เปิดหน้าเว็บอ้างอิง"
      },
      "overview": [
        {
          "id": "overview_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เว็บไซต์ทางการ IDEA StatiCa",
          "desc": "ข้อมูลผลิตภัณฑ์ ฟีเจอร์ใหม่ และการอัปเดตเวอร์ชัน 25.x",
          "meta": "ideastatica.com",
          "url": "https://www.ideastatica.com/",
          "btnLabel": "ideastatica.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/",
          "iconType": "img",
          "iconValue": "../images/Product logo/IDEA STATICA.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "overview_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "หน้า IDEA StatiCa บน Google Sites",
          "desc": "รออัปเดตลิงก์หน้าย่อยบน Google Sites ของทีม CI-3D",
          "meta": "",
          "url": "https://sites.google.com/view/poducts-aec3d-tools/ci-3d-home",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/poducts-aec3d-tools/ci-3d-home",
          "iconType": "text",
          "iconValue": "SITE",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เวอร์ชันล่าสุด (IDEA StatiCa 25.x)",
          "desc": "ดาวน์โหลดตัวติดตั้ง IDEA StatiCa Setup จากหน้าเว็บไซต์ทางการ",
          "meta": "Windows 10/11 (64-bit)",
          "url": "https://www.ideastatica.com/th/product-downloads",
          "btnLabel": "Windows 10/11 (64-bit)",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/th/product-downloads",
          "iconType": "img",
          "iconValue": "../images/Product logo/IDEA STATICA.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "BIM Links & Integrations",
          "desc": "ตารางความเข้ากันได้และการเชื่อมต่อกับ Tekla, Revit, SAP2000, ETABS, STAAD.Pro",
          "meta": "Checkbot / Plugins",
          "url": "https://www.ideastatica.com/bim-links/supported-integrations",
          "btnLabel": "Checkbot / Plugins",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/bim-links/supported-integrations",
          "iconType": "text",
          "iconValue": "BIM",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ไฟล์ติดตั้งสำรอง (Google Sites / Drive ภายใน)",
          "desc": "ลิงก์ดาวน์โหลดไฟล์ติดตั้งบน Google Sites ของทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "DRV",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ทดลองใช้งาน IDEA StatiCa ฟรี 14 วัน",
          "desc": "ลงทะเบียนขอรับสิทธิ์ทดลองใช้ครบทุกฟังก์ชัน (Steel & Concrete) ผ่านหน้าเว็บทางการ",
          "meta": "",
          "url": "https://www.ideastatica.com/th/free-trial",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/th/free-trial",
          "iconType": "img",
          "iconValue": "../images/Product logo/IDEA STATICA.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เอกสารขั้นตอนการขอและเปิดใช้งาน Trial (ภาษาไทย)",
          "desc": "รออัปเดตลิงก์ไฟล์เอกสาร PDF ภาษาไทยจากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้งและการจัดการสิทธิ์ (Licensing Guide)",
          "desc": "ศูนย์ช่วยเหลือทางการของ IDEA StatiCa (รวมสเปกคอมพิวเตอร์และวิธี Activate)",
          "meta": "",
          "url": "https://www.ideastatica.com/support-center/downloads-licensing",
          "btnLabel": "เปิดดูคู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/support-center/downloads-licensing",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ศูนย์ความรู้และบทเรียนออนไลน์ (Support & Campus)",
          "desc": "รวมบทความทฤษฎี CBFEM มาตรฐาน AISC / Eurocode และตัวอย่างการออกแบบจุดต่อ",
          "meta": "",
          "url": "https://www.ideastatica.com/th/support-center",
          "btnLabel": "เปิดศูนย์ข้อมูล",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.ideastatica.com/th/support-center",
          "iconType": "text",
          "iconValue": "KB",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และคู่มือติดตั้ง IDEA StatiCa (ภาษาไทย)",
          "desc": "รออัปเดตลิงก์ไฟล์โบรชัวร์และคู่มือภาษาไทยจากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_idea-statica_1",
          "question": "IDEA StatiCa ต้องใช้สเปกคอมพิวเตอร์และระบบปฏิบัติการอย่างไร?",
          "answer": "รองรับระบบปฏิบัติการ Windows 10 (64-bit เวอร์ชัน 1809 ขึ้นไป) และแนะนำ Windows 11 (64-bit) ซีพียู Intel Core i3 / AMD Ryzen 3 ขึ้นไป (แนะนำ Core i7 / Ryzen 7) หน่วยความจำ RAM ขั้นต่ำ 16 GB (แนะนำ 32 GB) พื้นที่ว่างประมาณ 3 GB และต้องติดตั้ง Microsoft .NET Desktop Runtime 8.0 (ไม่แนะนำให้รันบน Virtual Machine หรือซีพียูสถาปัตยกรรม ARM64)"
        },
        {
          "id": "faq_idea-statica_2",
          "question": "IDEA StatiCa เชื่อมต่อกับโปรแกรมวิเคราะห์โครงสร้างและ BIM ตัวใดได้บ้าง?",
          "answer": "สามารถส่งโมเดลผ่านระบบ BIM Link (IDEA StatiCa Checkbot) ร่วมกับโปรแกรมชั้นนำ เช่น Tekla Structures, Autodesk Revit, Advance Steel, SAP2000, ETABS, STAAD.Pro และ Autodesk Robot Structural Analysis"
        },
        {
          "id": "faq_idea-statica_3",
          "question": "สิทธิ์ทดลองใช้ (Free Trial) ของ IDEA StatiCa ใช้งานได้กี่วัน?",
          "answer": "สิทธิ์ทดลองใช้ฟรีมีระยะเวลา 14 วัน โดยผูกกับบัญชีผู้ใช้ (Cloud/Account-based License) หลังลงทะเบียนที่หน้าเว็บทางการจะได้รับอีเมลยืนยันเพื่อล็อกอินเข้าใช้งานผ่านแอปพลิเคชัน IDEA StatiCa"
        }
      ]
    },
    "site-around": {
      "meta": {
        "slug": "site-around",
        "name": "SITE AROUND",
        "logo": "../images/Product logo/SITE AROUND.jpg",
        "homeLogo": "images/Product logo/SITE AROUND.jpg",
        "icon": "map",
        "pageTitle": "SITE AROUND",
        "pageDesc": "แพลตฟอร์มบริหารและควบคุมงานก่อสร้างบนคลาวด์แบบครบวงจร พร้อมระบบตรวจรับงานและเซ็นเซอร์ IoT",
        "siteUrl": "",
        "siteLabel": "เปิดหน้าเว็บอ้างอิง"
      },
      "overview": [
        {
          "id": "overview_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เว็บไซต์ทางการ Sitearound",
          "desc": "ข้อมูลแพลตฟอร์ม โซลูชันงานก่อสร้าง และอุปกรณ์ IoT หน้างาน",
          "meta": "sitearound.com",
          "url": "https://www.sitearound.com/",
          "btnLabel": "sitearound.com",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/",
          "iconType": "img",
          "iconValue": "../images/Product logo/SITE AROUND.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "overview_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Sitearound CM",
          "desc": "ระบบบริหารโครงการก่อสร้าง จัดการเอกสาร แผนงาน และตรวจรับงาน",
          "meta": "Construction Management",
          "url": "https://www.sitearound.com/sitearound-cm-3/",
          "btnLabel": "Construction Management",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/sitearound-cm-3/",
          "iconType": "text",
          "iconValue": "CM",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "overview_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "หน้า Site Around บน Google Sites",
          "desc": "รออัปเดตลิงก์หน้าย่อยบน Google Sites ของทีม CI-3D",
          "meta": "",
          "url": "https://sites.google.com/view/poducts-aec3d-tools/ci-3d-home",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/poducts-aec3d-tools/ci-3d-home",
          "iconType": "text",
          "iconValue": "SITE",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Sitearound CM (Cloud Platform)",
          "desc": "แพลตฟอร์มบริหารงานก่อสร้างบนคลาวด์ รองรับการใช้งานผ่านเว็บเบราว์เซอร์และอุปกรณ์พกพา",
          "meta": "Web / Mobile App",
          "url": "https://www.sitearound.com/sitearound-cm-3/",
          "btnLabel": "Web / Mobile App",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/sitearound-cm-3/",
          "iconType": "img",
          "iconValue": "../images/Product logo/SITE AROUND.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Sitearound FM",
          "desc": "ระบบบริหารจัดการอาคารและงานซ่อมบำรุง (Facility Management)",
          "meta": "Cloud SaaS",
          "url": "https://www.sitearound.com/sitearound-fm2/",
          "btnLabel": "Cloud SaaS",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/sitearound-fm2/",
          "iconType": "text",
          "iconValue": "FM",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Construction IoT & Hardware",
          "desc": "โซลูชันเซ็นเซอร์ IoT, กล้อง AI Camera และระบบติดตามตำแหน่งหน้างาน",
          "meta": "Hardware & Cloud",
          "url": "https://www.sitearound.com/solutions-and-hardware/",
          "btnLabel": "Hardware & Cloud",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/solutions-and-hardware/",
          "iconType": "text",
          "iconValue": "IoT",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ลิงก์เข้าสู่ระบบ Web Portal และดาวน์โหลดแอปมือถือ",
          "desc": "ลิงก์ตรงสำหรับลูกค้าล็อกอินเข้าโปรเจกต์และลิงก์ดาวน์โหลดแอปมือถือ",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "APP",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ติดต่อขอสาธิตการใช้งาน (Request Demo / Trial)",
          "desc": "ลงทะเบียนนัดหมายทีมงานเพื่อสาธิตระบบ Sitearound CM / FM และขอสิทธิ์ทดลองใช้งานสำหรับองค์กร",
          "meta": "",
          "url": "https://www.sitearound.com/contact-us-2/",
          "btnLabel": "หน้าติดต่อขอ Demo",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/contact-us-2/",
          "iconType": "img",
          "iconValue": "../images/Product logo/SITE AROUND.jpg",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "แบบฟอร์มขอเปิดบัญชีทดลองใช้สำหรับฝ่ายขาย CI-3D",
          "desc": "รออัปเดตลิงก์แบบฟอร์มขอเปิดบัญชีทดลองใช้จากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "FRM",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เพลย์ลิสต์วิดีโอสาธิตการใช้งาน Sitearound (YouTube)",
          "desc": "รวมคลิปสาธิตฟีเจอร์การบริหารโครงการก่อสร้างและกรณีศึกษาการใช้งานจริง",
          "meta": "",
          "url": "https://www.youtube.com/@sitearound3788",
          "btnLabel": "เปิดดูวิดีโอ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.youtube.com/@sitearound3788",
          "iconType": "text",
          "iconValue": "YT",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "บทความและแนวทางบริหารงานก่อสร้างดิจิทัล (Blog)",
          "desc": "บทความอัปเดตเทคโนโลยี Construction Tech, IoT และระบบบริหารหน้างาน",
          "meta": "",
          "url": "https://www.sitearound.com/blog/",
          "btnLabel": "เปิดอ่านบทความ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.sitearound.com/blog/",
          "iconType": "text",
          "iconValue": "WEB",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "โบรชัวร์และคู่มือการใช้งาน Sitearound (ภาษาไทย)",
          "desc": "รออัปเดตลิงก์ไฟล์โบรชัวร์และคู่มือ PDF จากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_site-around_1",
          "question": "Sitearound เป็นซอฟต์แวร์ประเภทใด ต้องติดตั้งลงเครื่องคอมพิวเตอร์หรือไม่?",
          "answer": "Sitearound เป็นแพลตฟอร์มบริหารจัดการงานก่อสร้างบนระบบคลาวด์ (Cloud SaaS) ผู้ใช้งานสามารถเข้าใช้งานผ่านเว็บเบราว์เซอร์บนคอมพิวเตอร์และแอปพลิเคชันบนสมาร์ตโฟน/แท็บเล็ตได้ทันทีโดยไม่ต้องติดตั้งเซิร์ฟเวอร์เอง"
        },
        {
          "id": "faq_site-around_2",
          "question": "Sitearound แบ่งออกเป็นกี่โมดูลหลัก?",
          "answer": "ประกอบด้วยโมดูลหลัก ได้แก่ Sitearound CM (บริหารโครงการก่อสร้าง เอกสาร แผนงาน และตรวจรับงาน), Sitearound FM (บริหารจัดการอาคารและงานซ่อมบำรุง) และระบบเชื่อมต่ออุปกรณ์ Construction IoT / AI Camera สำหรับติดตามสถานะและความปลอดภัยหน้างาน"
        },
        {
          "id": "faq_site-around_3",
          "question": "หากลูกค้าต้องการทดลองใช้งานหรือดูการสาธิตระบบ (Demo) ต้องทำอย่างไร?",
          "answer": "สามารถลงทะเบียนนัดหมายผ่านหน้า Contact Us ของเว็บไซต์ทางการ (https://www.sitearound.com/contact-us-2/) หรือติดต่อฝ่ายขาย CI-3D เพื่อประสานงานนัดสาธิตระบบตามขนาดโครงการของลูกค้า"
        }
      ]
    },
    "bluebeam": {
      "meta": {
        "slug": "bluebeam",
        "name": "BLUEBEAM",
        "logo": "../images/Product logo/BLUEBEAM.png",
        "homeLogo": "images/Product logo/BLUEBEAM.png",
        "icon": "file-check-2",
        "pageTitle": "BLUEBEAM",
        "pageDesc": "โซลูชันจัดการไฟล์ PDF สำหรับตรวจแบบ ถอดปริมาณ (Takeoff) และประสานงานก่อสร้างแบบเรียลไทม์",
        "siteUrl": "",
        "siteLabel": "เปิดหน้าเว็บอ้างอิง"
      },
      "overview": [
        {
          "id": "overview_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "หน้าข้อมูล Bluebeam 21 (8Baht Tools)",
          "desc": "รวมลิงก์ติดตั้ง การเปิดใช้งาน และตารางเปรียบเทียบแผน Basics / Core / Complete",
          "meta": "8Baht Tools Portal",
          "url": "https://8bahtapp.github.io/th/other/#bluebeam",
          "btnLabel": "8Baht Tools Portal",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://8bahtapp.github.io/th/other/#bluebeam",
          "iconType": "img",
          "iconValue": "../images/Product logo/BLUEBEAM.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "overview_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "หน้า Bluebeam บน Google Sites",
          "desc": "รออัปเดตลิงก์หน้าย่อย Bluebeam บน Google Sites ของทีม",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "SITE",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Bluebeam Revu 21 (เวอร์ชันล่าสุด)",
          "desc": "ตัวติดตั้งหลักสำหรับใบอนุญาตเช่าใช้ (ใช้ร่วมกันทุกแผน Basics, Core, Complete)",
          "meta": "Windows (64-bit)",
          "url": "https://www.bluebeam.com/download/",
          "btnLabel": "Windows (64-bit)",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.bluebeam.com/download/",
          "iconType": "img",
          "iconValue": "../images/Product logo/BLUEBEAM.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "การเปิดใช้งานสิทธิ์ (Bluebeam Gateway & BBID)",
          "desc": "คู่มือการตั้งค่าผู้ใช้และล็อกอินเข้าใช้งานด้วย Bluebeam ID (BBID)",
          "meta": "Licensing Guide",
          "url": "https://support.bluebeam.com/revu/licensing/gateway-user-guide.html",
          "btnLabel": "Licensing Guide",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://support.bluebeam.com/revu/licensing/gateway-user-guide.html",
          "iconType": "text",
          "iconValue": "ACT",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คัดลอกชุดข้อความส่งลูกค้า (Download + Activate)",
          "desc": "รวมลิงก์ดาวน์โหลด ลิงก์วิธี Activate และลิงก์บริการช่วยเหลือในคลิกเดียว",
          "meta": "ชุดข้อความพร้อมส่ง",
          "url": "https://8baht.com/help",
          "btnLabel": "ชุดข้อความพร้อมส่ง",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "Bluebeam 21\\nDownload: https://www.bluebeam.com/download/\\nActivate: https://support.bluebeam.com/revu/licensing/gateway-user-guide.html\\nบริการช่วยเหลือ: https://8baht.com/help",
          "iconType": "text",
          "iconValue": "SUP",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ทดลองใช้งาน Bluebeam Revu 21 ฟรี (14 วัน)",
          "desc": "ลงทะเบียนสร้างบัญชี Bluebeam ID (BBID) เพื่อรับสิทธิ์ทดลองใช้งานฟีเจอร์ระดับ Complete",
          "meta": "",
          "url": "https://www.bluebeam.com/try-it-free",
          "btnLabel": "หน้าลงทะเบียน",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.bluebeam.com/try-it-free",
          "iconType": "img",
          "iconValue": "../images/Product logo/BLUEBEAM.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบแผน Bluebeam Revu 21 (3 แพ็กเกจ)",
          "desc": "เอกสาร PDF เปรียบเทียบฟีเจอร์แต่ละแพ็กเกจ (จาก Google Drive ในระบบ 8Baht Tools)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1yORh85s-Gm_3FqwqNSAXtftH4eQgjJ1b/view",
          "btnLabel": "เปิดดู PDF",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1yORh85s-Gm_3FqwqNSAXtftH4eQgjJ1b/view",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือจัดการสิทธิ์ผู้ใช้งานผ่าน Bluebeam Gateway",
          "desc": "วิธีเพิ่มผู้ใช้งาน กำหนดสิทธิ์ Subscription และจัดการบัญชีองค์กร",
          "meta": "",
          "url": "https://support.bluebeam.com/revu/licensing/gateway-user-guide.html",
          "btnLabel": "เปิดดูคู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://support.bluebeam.com/revu/licensing/gateway-user-guide.html",
          "iconType": "text",
          "iconValue": "DOC",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ศูนย์ช่วยเหลือทางการ Bluebeam Support Center",
          "desc": "รวมคู่มือการใช้งานและการแก้ไขปัญหาการติดตั้ง Bluebeam Revu",
          "meta": "",
          "url": "https://support.bluebeam.com/home.html",
          "btnLabel": "เปิดศูนย์ช่วยเหลือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://support.bluebeam.com/home.html",
          "iconType": "text",
          "iconValue": "SUP",
          "iconColor": "icon-green",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือการติดตั้งและใช้งาน Bluebeam Revu 21 ภาษาไทย",
          "desc": "รออัปเดตลิงก์ไฟล์คู่มือการติดตั้งภาษาไทยจากทีม CI-3D",
          "meta": "",
          "url": "",
          "btnLabel": "เปิดลิงก์",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-orange",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์"
        }
      ],
      "faq": [
        {
          "id": "faq_bluebeam_1",
          "question": "Bluebeam Revu 21 มีแผนการใช้งาน (Subscription Plans) อะไรบ้าง?",
          "answer": "แบ่งออกเป็น 3 แผนหลัก ได้แก่ Basics (งานอ่าน แก้ไข และทำ Markup PDF พื้นฐาน), Core (เพิ่มเครื่องมือวัดพื้นที่/ปริมาตรงานก่อสร้าง, Overlay/Compare Drawings และ Bluebeam Studio) และ Complete (เพิ่ม Dynamic Fill, Quantity Link เชื่อม Excel และระบบ Scripting/Batch Automation) โดยทั้ง 3 แผนใช้ไฟล์ติดตั้งตัวเดียวกัน"
        },
        {
          "id": "faq_bluebeam_2",
          "question": "การเปิดใช้งาน (Activate) Bluebeam Revu 21 ทำอย่างไร?",
          "answer": "Bluebeam Revu 21 เปลี่ยนมาใช้ระบบล็อกอินด้วยบัญชี Bluebeam ID (BBID) แทนการใช้ Serial Number แบบเดิม ผู้ดูแลระบบ (Org Admin) จะกำหนดสิทธิ์ให้ผู้ใช้งานผ่านระบบ Bluebeam Gateway จากนั้นผู้ใช้สามารถล็อกอินเข้าโปรแกรมโดยเลือก Region ให้ตรงกับที่ลงทะเบียนไว้"
        },
        {
          "id": "faq_bluebeam_3",
          "question": "หากเปิดโปรแกรมแล้วอยู่ในโหมดอ่านอย่างเดียว (Read-Only Mode) ต้องแก้ไขอย่างไร?",
          "answer": "ให้ตรวจสอบการล็อกอินที่มุมขวาบนของโปรแกรมว่าได้ลงชื่อเข้าใช้ด้วยอีเมล Bluebeam ID ที่ได้รับการจัดสรรสิทธิ์ Subscription (Seat) ในระบบ Bluebeam Gateway แล้วหรือไม่ และตรวจสอบว่าเลือกเซิร์ฟเวอร์ Region ตรงกับบัญชีที่สร้างไว้"
        }
      ]
    },
    "foxit-tools": {
      "meta": {
        "slug": "foxit-tools",
        "name": "Foxit Tools",
        "logo": "../images/Product logo/Foxit Tools.png",
        "homeLogo": "images/Product logo/Foxit Tools.png",
        "icon": "file-text",
        "pageTitle": "FOXIT TOOLS",
        "pageDesc": "โปรแกรมจัดการ แก้ไข และลงนามเอกสาร PDF ประสิทธิภาพสูงสำหรับองค์กร (Perpetual & Subscription)",
        "siteUrl": "",
        "siteLabel": "เปิดหน้าเว็บอ้างอิง"
      },
      "overview": [
        {
          "id": "overview_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ศูนย์รวมข้อมูล Foxit Tools (8Baht Tools)",
          "desc": "หน้าเว็บสาธารณะรวมลิงก์ติดตั้ง ทดลองใช้ เอกสารเปรียบเทียบ และ FAQ",
          "meta": "เปิดได้ทันที",
          "url": "https://8bahtapp.github.io/th/foxit/",
          "btnLabel": "เปิดได้ทันที",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://8bahtapp.github.io/th/foxit/",
          "iconType": "img",
          "iconValue": "../images/Product logo/Foxit Tools.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "overview_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Google Sites: Foxit Tools (ลิงก์จาก Ci-3D HOME)",
          "desc": "หน้า Google Sites ที่เชื่อมจากการ์ด Foxit Tools บนหน้าหลัก (ต้องล็อกอินบัญชีที่มีสิทธิ์)",
          "meta": "",
          "url": "https://sites.google.com/view/8baht--tools/foxit?authuser=0",
          "btnLabel": "ดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://sites.google.com/view/8baht--tools/foxit?authuser=0",
          "iconType": "text",
          "iconValue": "SITE",
          "iconColor": "icon-blue",
          "status": "pending",
          "pendingText": "รอเพิ่มลิงก์สาธารณะ (ต้องใช้สิทธิ์ภายใน)"
        }
      ],
      "install": [
        {
          "id": "install_1",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit - Perpetual (ซื้อขาด v14)",
          "desc": "เปิดใช้งานด้วย License Key (หากออเดอร์มีหลายสิทธิ์จะใช้คีย์เดียวกัน)",
          "meta": "ลิงก์ติดตั้ง & คู่มือ",
          "url": "https://8bahtapp.github.io/docs/foxit/perpetual/",
          "btnLabel": "ลิงก์ติดตั้ง & คู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "Foxit - Perpetual\\nดาวน์โหลดติดตั้ง: https://8bahtapp.github.io/docs/foxit/perpetual/\\nบริการช่วยเหลือ: https://8baht.com/help",
          "iconType": "img",
          "iconValue": "../images/Product logo/Foxit Tools.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_2",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit - Subscription (เช่าใช้ v2026)",
          "desc": "ใบอนุญาตเช่าใช้รายปี เปิดใช้งานด้วยการล็อกอินอีเมลผู้ใช้งาน",
          "meta": "ลิงก์ติดตั้ง & คู่มือ",
          "url": "https://8bahtapp.github.io/docs/foxit/subscription/",
          "btnLabel": "ลิงก์ติดตั้ง & คู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "Foxit - Subscription\\nดาวน์โหลดติดตั้ง: https://8bahtapp.github.io/docs/foxit/subscription/\\nบริการช่วยเหลือ: https://8baht.com/help",
          "iconType": "img",
          "iconValue": "../images/Product logo/Foxit Tools.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_3",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit 13 (Perpetual เวอร์ชันก่อนหน้า)",
          "desc": "ตัวติดตั้งสำหรับลูกค้าที่ถือสิทธิ์ซื้อขาดเวอร์ชัน 13",
          "meta": "เวอร์ชันก่อนหน้า",
          "url": "https://8bahtapp.github.io/docs/foxit/older/",
          "btnLabel": "เวอร์ชันก่อนหน้า",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "Foxit 13\\nดาวน์โหลด: https://8bahtapp.github.io/docs/foxit/older/\\nบริการช่วยเหลือ: https://8baht.com/help",
          "iconType": "text",
          "iconValue": "V13",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "install_4",
          "layout": "grid",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit V11 - V12 (Perpetual เวอร์ชันก่อนหน้า)",
          "desc": "ตัวติดตั้งสำหรับลูกค้าที่ถือสิทธิ์ซื้อขาดเวอร์ชัน 11 และ 12",
          "meta": "เวอร์ชันก่อนหน้า",
          "url": "https://8bahtapp.github.io/docs/foxit/older/",
          "btnLabel": "เวอร์ชันก่อนหน้า",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "Foxit V11 - V12\\nดาวน์โหลด: https://8bahtapp.github.io/docs/foxit/older/\\nบริการช่วยเหลือ: https://8baht.com/help",
          "iconType": "text",
          "iconValue": "V11-12",
          "iconColor": "icon-dark",
          "status": "active",
          "pendingText": ""
        }
      ],
      "trial": [
        {
          "id": "trial_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit Perpetual - Trial (ทดลองใช้ 14 วัน)",
          "desc": "ดาวน์โหลดตัวติดตั้งทดลองใช้ Foxit PDF Editor (v14.0.4 Setup .exe สำหรับ Windows 64-bit)",
          "meta": "",
          "url": "https://cdn01.foxitsoftware.com/product/phantomPDF/desktop/win/14.0.4/FoxitPDFEditor1404_L10N_Setup_Website_x64.exe",
          "btnLabel": "ดาวน์โหลด .EXE",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://cdn01.foxitsoftware.com/product/phantomPDF/desktop/win/14.0.4/FoxitPDFEditor1404_L10N_Setup_Website_x64.exe",
          "iconType": "img",
          "iconValue": "../images/Product logo/Foxit Tools.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "trial_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit Subscription - Trial (ทดลองใช้ 14 วัน)",
          "desc": "ลงทะเบียนทดลองใช้ Foxit PDF Editor+ (Subscription) บนหน้าเว็บไซต์ทางการ",
          "meta": "",
          "url": "https://www.foxit.com/downloads/",
          "btnLabel": "หน้าดาวน์โหลด",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://www.foxit.com/downloads/",
          "iconType": "img",
          "iconValue": "../images/Product logo/Foxit Tools.png",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "docs": [
        {
          "id": "docs_1",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "เปรียบเทียบแผน Foxit PDF Editor",
          "desc": "เอกสารเปรียบเทียบฟีเจอร์และรูปแบบสิทธิ์การใช้งาน (Google Drive)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1k8uje7mrdMhMOIBL893qf7IiBYGzL6N7/view?usp=sharing",
          "btnLabel": "เปิดดู PDF",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1k8uje7mrdMhMOIBL893qf7IiBYGzL6N7/view?usp=sharing",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_2",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit PDF Editor Data Sheets",
          "desc": "เอกสารข้อมูลจำเพาะทางเทคนิคของผลิตภัณฑ์ (Google Drive)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1fcld_YtxjDdg-YgEsOeVE-gApsYPGUtT/view?usp=sharing",
          "btnLabel": "เปิดดู PDF",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1fcld_YtxjDdg-YgEsOeVE-gApsYPGUtT/view?usp=sharing",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_3",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "Foxit PDF Editor Solution",
          "desc": "เอกสารแนะนำโซลูชันการใช้งานสำหรับองค์กร (Google Drive)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1p81JFl7r4tsPdoatf_dPsu1dP6u_MRE1/view?usp=sharing",
          "btnLabel": "เปิดดู PDF",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1p81JFl7r4tsPdoatf_dPsu1dP6u_MRE1/view?usp=sharing",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_4",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "ตารางเปรียบเทียบแผน Subscription vs Perpetual",
          "desc": "ตารางเปรียบเทียบความแตกต่างระหว่าง Foxit PDF Editor และ Editor+ (Google Drive)",
          "meta": "",
          "url": "https://drive.google.com/file/d/1yQQOrbQzehKB7JVN1tBp_2QEydtf4I8m/view",
          "btnLabel": "เปิดดู PDF",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://drive.google.com/file/d/1yQQOrbQzehKB7JVN1tBp_2QEydtf4I8m/view",
          "iconType": "text",
          "iconValue": "PDF",
          "iconColor": "icon-red",
          "status": "active",
          "pendingText": ""
        },
        {
          "id": "docs_5",
          "layout": "row",
          "subsection": "",
          "subsectionLink": "",
          "subsectionLinkText": "",
          "title": "คู่มือถอนสิทธิ์ (Deactivate) Foxit Perpetual ก่อนย้ายเครื่อง",
          "desc": "คู่มือขั้นตอนการถอนสิทธิ์ออกจากเครื่องเดิมเพื่อย้ายไปติดตั้งเครื่องใหม่",
          "meta": "",
          "url": "https://8bahtapp.github.io/docs/foxit/manage/#decivate",
          "btnLabel": "เปิดดูคู่มือ",
          "url2": "",
          "btnLabel2": "",
          "extraLinks": [],
          "copyUrl": "https://8bahtapp.github.io/docs/foxit/manage/#decivate",
          "iconType": "text",
          "iconValue": "KB",
          "iconColor": "icon-blue",
          "status": "active",
          "pendingText": ""
        }
      ],
      "faq": [
        {
          "id": "faq_foxit-tools_1",
          "question": "Foxit ปัจจุบันเป็นเวอร์ชันอะไร?",
          "answer": "Foxit Perpetual (ใบอนุญาตซื้อขาด) ปัจจุบันคือ เวอร์ชัน 14 ส่วน Foxit Subscription (ใบอนุญาตเช่าใช้) ปัจจุบันคือ เวอร์ชัน 2026 สามารถตรวจสอบประวัติการอัปเดตได้ที่ https://www.foxit.com/pdf-editor/version-history.html"
        },
        {
          "id": "faq_foxit-tools_2",
          "question": "Foxit PDF Editor มีแผนการใช้งานอะไรบ้าง?",
          "answer": "แบบ Subscription (เช่าใช้) มี 2 แผน คือ Foxit PDF Editor และ Foxit PDF Editor+ ส่วนแบบ Perpetual (ซื้อขาด) มีแผน Foxit PDF Editor สามารถดูตารางเปรียบเทียบได้ในแท็บคู่มือ (Document)"
        },
        {
          "id": "faq_foxit-tools_3",
          "question": "Foxit Perpetual หากคอมพิวเตอร์เสียหรือต้องการย้ายเครื่องต้องทำอย่างไร?",
          "answer": "Foxit Perpetual จำเป็นต้อง Deactivate ทุกครั้งก่อนลบโปรแกรมหรือย้ายไปใช้งานที่เครื่องอื่น หากเครื่องเดิมเสียไม่สามารถ Deactivate ได้ โปรดเปิดเคสที่ https://8baht.com/help โดยแจ้ง License Key (SN) พร้อมกับชื่อเครื่องคอมพิวเตอร์เดิม"
        }
      ]
    }
  }
};

window.CI3D_CMS = (function() {
    const STORAGE_KEY = 'ci3d_cms_data_v2';
    const HOME_KEY = 'ci3d_products_v10';
    const TRASH_KEY = 'ci3d_cms_trash_v1';

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getData() {
        const defaults = clone(window.CI3D_DEFAULT_DATA.products);
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return defaults;
            const saved = JSON.parse(raw);
            Object.keys(defaults).forEach(slug => {
                if (saved[slug]) {
                    defaults[slug].meta = Object.assign({}, defaults[slug].meta, saved[slug].meta || {});
                    ['overview', 'install', 'trial', 'docs', 'faq'].forEach(tab => {
                        if (Array.isArray(saved[slug][tab])) {
                            defaults[slug][tab] = saved[slug][tab];
                        }
                    });
                }
            });
            return defaults;
        } catch (e) {
            console.error('CI3D_CMS getData error:', e);
            return defaults;
        }
    }

    function saveData(productsData) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(productsData));
    }

    function getHomeProducts() {
        const defaults = clone(window.CI3D_DEFAULT_DATA.home);
        const stripAdmin = (arr) => (Array.isArray(arr) ? arr : defaults).filter(p => {
            if (!p) return false;
            const id = (p.id || '').toLowerCase();
            const slug = (p.slug || '').toLowerCase();
            const link = (p.link || '').toLowerCase();
            return id !== 'home_admin_other' && slug !== 'other' && !link.includes('admin.html');
        });
        try {
            const raw = localStorage.getItem(HOME_KEY);
            if (!raw) {
                const cleanDefaults = stripAdmin(defaults);
                localStorage.setItem(HOME_KEY, JSON.stringify(cleanDefaults));
                return cleanDefaults;
            }
            const parsed = JSON.parse(raw);
            const cleaned = stripAdmin(parsed);
            if (Array.isArray(parsed) && cleaned.length !== parsed.length) {
                localStorage.setItem(HOME_KEY, JSON.stringify(cleaned));
            }
            return cleaned;
        } catch (e) {
            return stripAdmin(defaults);
        }
    }

    function saveHomeProducts(list) {
        localStorage.setItem(HOME_KEY, JSON.stringify(list));
    }

    function getTrash() {
        try {
            const raw = localStorage.getItem(TRASH_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveTrash(list) {
        localStorage.setItem(TRASH_KEY, JSON.stringify(list));
    }

    function resetAll() {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(HOME_KEY);
        localStorage.removeItem(TRASH_KEY);
    }

    const COPY_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;

    function buildIconHTML(item, isRow) {
        if (item.iconType === 'img' && item.iconValue) {
            return `<div class="app-icon"><img src="${escapeHtml(item.iconValue)}" alt="${escapeHtml(item.title)}"></div>`;
        }
        const colorClass = item.iconColor || 'icon-blue';
        const styleAttr = isRow ? ' style="width: 36px; height: 36px; font-size: 12px; border-radius: 8px;"' : '';
        return `<div class="app-icon ${escapeHtml(colorClass)}"${styleAttr}>${escapeHtml(item.iconValue || 'DOC')}</div>`;
    }

    function buildDescHTML(descStr) {
        if (!descStr) return '';
        return String(descStr).split(' | ').map(line => `<p>${escapeHtml(line.trim())}</p>`).join('');
    }

    function renderCardHTML(item) {
        const hasUrl = Boolean(item.url && item.url.trim() && item.url.trim() !== '#');
        const isPending = item.status === 'pending' || (!hasUrl && !item.url2);
        const pendingBadgeText = item.pendingText || 'รอเพิ่มลิงก์';
        const copyTarget = (item.copyUrl && item.copyUrl.trim() && item.copyUrl.trim() !== '#') ? item.copyUrl.trim() : (hasUrl ? item.url.trim() : '');

        if (item.layout === 'grid') {
            const iconHTML = buildIconHTML(item, false);
            const descHTML = buildDescHTML(item.desc);
            if (hasUrl && !item.url2) {
                return `
                <a href="${escapeHtml(item.url)}" target="_blank" class="app-card">
                    <div class="app-header">
                        ${iconHTML}
                        <div class="app-info">
                            <h3>${escapeHtml(item.title)}</h3>
                            ${descHTML}
                        </div>
                    </div>
                    <div class="app-footer">
                        <span class="app-footer-text">${escapeHtml(item.meta || item.btnLabel || 'เปิดลิงก์')}</span>
                        ${isPending ? `<span class="badge-pending" style="display:inline-flex; align-items:center;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; vertical-align:-1px;"><path d="M9 17H7A5 5 0 0 1 7 7"/><path d="M15 7h2a5 5 0 0 1 4 8"/><line x1="8" y1="12" x2="12" y2="12"/><line x1="2" y1="2" x2="22" y2="22"/></svg>${escapeHtml(pendingBadgeText)}</span>` : ''}
                        ${copyTarget ? `<button class="copy-btn" onclick="copyToClipboard(event, '${escapeHtml(copyTarget)}')">${COPY_SVG} Copy Link</button>` : ''}
                    </div>
                </a>`;
            } else {
                return `
                <div class="app-card static-card">
                    <div class="app-header">
                        ${iconHTML}
                        <div class="app-info">
                            <h3>${escapeHtml(item.title)}</h3>
                            ${descHTML}
                        </div>
                    </div>
                    <div class="app-footer">
                        ${item.meta ? `<span class="app-footer-text">${escapeHtml(item.meta)}</span>` : ''}
                        ${hasUrl ? `<a href="${escapeHtml(item.url)}" target="_blank" class="btn-pill">${escapeHtml(item.btnLabel || 'เปิดลิงก์')}</a>` : ''}
                        ${item.url2 ? `<a href="${escapeHtml(item.url2)}" target="_blank" class="btn-pill">${escapeHtml(item.btnLabel2 || 'ลิงก์ 2')}</a>` : ''}
                        ${isPending ? `<span class="badge-pending" style="display:inline-flex; align-items:center;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; vertical-align:-1px;"><path d="M9 17H7A5 5 0 0 1 7 7"/><path d="M15 7h2a5 5 0 0 1 4 8"/><line x1="8" y1="12" x2="12" y2="12"/><line x1="2" y1="2" x2="22" y2="22"/></svg>${escapeHtml(pendingBadgeText)}</span>` : ''}
                        ${copyTarget ? `<button class="copy-btn" onclick="copyToClipboard(event, '${escapeHtml(copyTarget)}')">${COPY_SVG} Copy Link</button>` : ''}
                    </div>
                </div>`;
            }
        } else {
            // Row layout (Trial / Docs list-wrapper)
            const iconHTML = buildIconHTML(item, item.iconType !== 'img');
            const descHTML = buildDescHTML(item.desc);
            const extraBtns = Array.isArray(item.extraLinks)
                ? item.extraLinks.filter(b => b && b.url).map(b => `<a href="${escapeHtml(b.url)}" target="_blank" class="btn-pill">${escapeHtml(b.label || 'เปิดลิงก์')}</a>`).join('')
                : '';
            return `
            <div class="app-card static-card" style="padding: 16px 20px;">
                <div class="app-header" style="margin-bottom: 0; align-items: center; flex-wrap: wrap;">
                    ${iconHTML}
                    <div class="app-info" style="flex-grow: 1;">
                        <h4 style="margin-bottom: 2px;">${escapeHtml(item.title)}</h4>
                        ${descHTML}
                    </div>
                    ${hasUrl ? `<a href="${escapeHtml(item.url)}" target="_blank" class="btn-pill">${escapeHtml(item.btnLabel || 'เปิดลิงก์')}</a>` : ''}
                    ${item.url2 ? `<a href="${escapeHtml(item.url2)}" target="_blank" class="btn-pill">${escapeHtml(item.btnLabel2 || 'ลิงก์ 2')}</a>` : ''}
                    ${extraBtns}
                    ${isPending ? `<span class="badge-pending" style="display:inline-flex; align-items:center;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:4px; vertical-align:-1px;"><path d="M9 17H7A5 5 0 0 1 7 7"/><path d="M15 7h2a5 5 0 0 1 4 8"/><line x1="8" y1="12" x2="12" y2="12"/><line x1="2" y1="2" x2="22" y2="22"/></svg>${escapeHtml(pendingBadgeText)}</span>` : ''}
                    ${copyTarget ? `<button class="copy-btn" onclick="copyToClipboard(event, '${escapeHtml(copyTarget)}')">${COPY_SVG} Copy Link</button>` : ''}
                </div>
            </div>`;
        }
    }

    function renderSectionItemsHTML(items) {
        if (!Array.isArray(items) || items.length === 0) {
            return `<div class="app-card static-card" style="padding:24px; text-align:center; color:var(--text-muted);">ยังไม่มีรายการในหมวดนี้ สามารถเพิ่มได้จากหน้า Admin</div>`;
        }
        let html = '';
        let i = 0;
        let lastSub = null;
        while (i < items.length) {
            const curSub = items[i].subsection || '';
            if (curSub && curSub !== lastSub) {
                const subLink = items[i].subsectionLink || '';
                const subLinkText = items[i].subsectionLinkText || 'ดูหน้ารวม';
                html += `
                <div class="subsection-title">
                    <span>${escapeHtml(curSub)}</span>
                    ${subLink ? `<a href="${escapeHtml(subLink)}" target="_blank" class="btn-pill">${escapeHtml(subLinkText)}</a>` : ''}
                </div>`;
                lastSub = curSub;
            } else if (!curSub && lastSub) {
                lastSub = '';
            }

            const curLayout = items[i].layout || 'grid';
            const wrapperClass = curLayout === 'grid' ? 'card-grid' : 'list-wrapper';
            html += `<div class="${wrapperClass}">`;
            while (i < items.length && (items[i].subsection || '') === curSub && (items[i].layout || 'grid') === curLayout) {
                html += renderCardHTML(items[i]);
                i++;
            }
            html += `</div>`;
        }
        return html;
    }

    function applyToCurrentProductPage() {
        const path = window.location.pathname;
        const m = path.match(/\/products\/([^\/]+)\.html$/i) || path.match(/([^\/\\]+)\.html$/i);
        if (!m) return;
        const slug = m[1].toLowerCase();
        const allData = getData();
        const prod = allData[slug];
        if (!prod) return;

        // 1. Update Navbar Admin link to point directly to this product
        const adminLinks = document.querySelectorAll('a[href$="admin.html"]');
        adminLinks.forEach(a => {
            a.setAttribute('href', `../admin.html?product=${slug}`);
        });

        // Respect custom redesigned pages (e.g., bilingual Archicad layout)
        if (document.body && document.body.dataset.customPage === 'true') {
            return;
        }

        // 2. Add Quick "แก้ไขข้อมูล (Admin)" button in header-section
        const headerSec = document.querySelector('.header-section');
        if (headerSec && !document.getElementById('ci3d-quick-admin-btn')) {
            let badgeBar = headerSec.querySelector('.site-badge-bar');
            if (!badgeBar) {
                badgeBar = document.createElement('div');
                badgeBar.className = 'site-badge-bar';
                badgeBar.style.marginTop = '12px';
                badgeBar.style.display = 'flex';
                badgeBar.style.gap = '8px';
                badgeBar.style.flexWrap = 'wrap';
                headerSec.appendChild(badgeBar);
            }
            const adminBtn = document.createElement('a');
            adminBtn.id = 'ci3d-quick-admin-btn';
            adminBtn.href = `../admin.html?product=${slug}`;
            adminBtn.className = 'btn-pill';
            adminBtn.style.borderColor = '#10b981';
            adminBtn.style.color = '#10b981';
            adminBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> จัดการข้อมูล (Admin)`;
            badgeBar.appendChild(adminBtn);
        }

        // 3. Apply Meta changes (Title, Description)
        if (prod.meta) {
            const titleEl = document.querySelector('.page-title');
            const descEl = document.querySelector('.page-desc');
            if (titleEl && prod.meta.pageTitle) titleEl.textContent = prod.meta.pageTitle;
            if (descEl && prod.meta.pageDesc) descEl.textContent = prod.meta.pageDesc;
        }

        // 4. Render Overview quick cards if present
        const overviewSec = document.getElementById('tab-overview');
        if (overviewSec && Array.isArray(prod.overview)) {
            let ovGrid = overviewSec.querySelector('.card-grid, .list-wrapper, #cms-overview-cards');
            if (prod.overview.length > 0) {
                if (!ovGrid) {
                    ovGrid = document.createElement('div');
                    ovGrid.id = 'cms-overview-cards';
                    overviewSec.appendChild(ovGrid);
                }
                ovGrid.outerHTML = `<div id="cms-overview-cards">${renderSectionItemsHTML(prod.overview)}</div>`;
            } else if (ovGrid && ovGrid.id === 'cms-overview-cards') {
                ovGrid.innerHTML = '';
            }
        }

        // 5. Render Install, Trial, Docs sections from CMS
        [
            ['tab-install', 'install'],
            ['tab-trial', 'trial'],
            ['tab-docs', 'docs']
        ].forEach(([secId, key]) => {
            const sec = document.getElementById(secId);
            if (!sec) return;
            const headerFlex = sec.querySelector('.section-header-flex');
            const headerHTML = headerFlex ? headerFlex.outerHTML : '';
            sec.innerHTML = headerHTML + renderSectionItemsHTML(prod[key]);
        });

        // 6. Render FAQs from CMS
        const faqSec = document.getElementById('tab-faq');
        if (faqSec && Array.isArray(prod.faq)) {
            const headerFlex = faqSec.querySelector('.section-header-flex');
            const headerHTML = headerFlex ? headerFlex.outerHTML : '';
            const faqItemsHTML = prod.faq.map(f => `
                <details>
                    <summary>${escapeHtml(f.question)}</summary>
                    <p>${f.answer}</p>
                </details>
            `).join('');
            faqSec.innerHTML = headerHTML + `<div class="faq-list">${faqItemsHTML || '<p style="color:var(--text-muted);">ยังไม่มีคำถามที่พบบ่อย</p>'}</div>`;
        }
    }

    document.addEventListener('DOMContentLoaded', applyToCurrentProductPage);

    return {
        STORAGE_KEY,
        HOME_KEY,
        TRASH_KEY,
        getData,
        saveData,
        getHomeProducts,
        saveHomeProducts,
        getTrash,
        saveTrash,
        resetAll,
        renderCardHTML,
        renderSectionItemsHTML,
        applyToCurrentProductPage
    };
})();
