// Live demos: personal projects, built into public/demos/<name>/ (see CLAUDE.md).
// Case studies: modules of the former employer's internal platform (NDA) —
// facts are owner-verified; visuals are synthetic mocks only.
export const projects = [
  {
    id: 7,
    slug: "massage-shop-pos",
    category: "live-demo",
    featured: true,
    nda: false,
    status: "live",
    year: 2026,
    name: { en: "Massage Shop POS", th: "ระบบ POS ร้านนวด" },
    type: { en: "Point of Sale / Shop Management", th: "ระบบขายหน้าร้าน / บริหารร้าน" },
    role: { en: "Solo developer (design + build)", th: "ออกแบบและพัฒนาเองทั้งหมด" },
    domain: { en: "Retail / Wellness", th: "ร้านค้า / ร้านนวด" },
    shortDescription: {
      en: "A tablet-first POS for massage shops: room status, bookings, therapist queue, PromptPay QR checkout, therapist commission and end-of-shift cash count.",
      th: "ระบบ POS สำหรับร้านนวดที่ออกแบบให้ใช้บนแท็บเล็ต: สถานะห้อง จองคิว คิวหมอ คิดเงินด้วย QR พร้อมเพย์ ค่ามือหมอ และปิดรอบนับเงิน"
    },
    problem: {
      en: "Small massage shops track rooms, bookings and therapist pay on paper or in chat. Owners can't see daily profit, and paying therapists fairly (commission, guarantees, tips, advances) takes hours of manual calculation.",
      th: "ร้านนวดเล็กๆ จดห้อง คิว และค่ามือหมอในกระดาษหรือแชท เจ้าของร้านไม่เห็นกำไรรายวัน และการจ่ายค่าหมอ (ค่ามือ การันตี ทิป เบิกล่วงหน้า) ต้องนั่งคิดเองหลายชั่วโมง"
    },
    solution: {
      en: "A single-screen front desk with big touch targets for staff aged 50+, PIN-protected owner pages for reports, payroll and settings, and printable reports.",
      th: "หน้าร้านจอเดียว ปุ่มใหญ่สำหรับพนักงานวัย 50+ หน้าเจ้าของร้านที่ล็อกด้วย PIN สำหรับรายงาน ค่าหมอ และตั้งค่า พร้อมพิมพ์รายงานได้"
    },
    features: {
      en: [
        "Live room status, open / extend / check out",
        "Discounts, tips, cash, PromptPay QR and split payment",
        "Booking calendar per therapist with clash detection",
        "Therapist queue, clock in / out, cash advances",
        "4-step shift close with banknote count",
        "Sales / commission / profit reports (1, 7, 30 days)",
        "Therapist payroll: commission + daily guarantee + tips − advances",
        "PIN-protected void bills and owner settings"
      ],
      th: [
        "สถานะห้องแบบเรียลไทม์ เปิดห้อง / ต่อเวลา / คิดเงิน",
        "ส่วนลด ทิป เงินสด QR พร้อมเพย์ และแบ่งจ่าย",
        "ตารางจองคิวรายหมอ พร้อมเช็คเวลาชน",
        "คิวหมอ เข้า-เลิกงาน เบิกเงินล่วงหน้า",
        "ปิดรอบ 4 ขั้นตอน พร้อมนับแบงก์",
        "รายงานยอดขาย / ค่ามือ / กำไร (1, 7, 30 วัน)",
        "คำนวณค่าหมอ: ค่ามือ + การันตีรายวัน + ทิป − เบิก",
        "ยกเลิกบิลและตั้งค่าต้องใช้ PIN เจ้าของร้าน"
      ]
    },
    impact: {
      en: "A ready-to-sell system for shop owners — try it with owner PIN 1234. Demo data is stored in your browser only.",
      th: "ระบบพร้อมขายสำหรับเจ้าของร้าน — ลองได้ด้วยรหัสเจ้าของร้าน 1234 ข้อมูลใน Demo เก็บในเบราว์เซอร์ของคุณเท่านั้น"
    },
    techStack: ["React 19", "Vite", "Tailwind CSS 4", "Supabase", "PromptPay QR"],
    image: "/images/demos/massage-pos.png",
    liveUrl: "/demos/massage-pos/index.html",
    githubUrl: null,
    demoPin: "1234"
  },
  {
    id: 8,
    slug: "reyours-experience-builder",
    category: "live-demo",
    featured: false,
    nda: false,
    status: "wip",
    year: 2026,
    name: { en: "ReYours — Surprise Experience Builder", th: "ReYours — ระบบสร้างเซอร์ไพรส์ออนไลน์" },
    type: { en: "Consumer web app / Interactive storytelling", th: "เว็บแอปสำหรับผู้ใช้ทั่วไป / Interactive Storytelling" },
    role: { en: "Solo developer (product, UX, build)", th: "คิดโปรดักต์ ออกแบบ และพัฒนาเองทั้งหมด" },
    domain: { en: "Consumer / Gifting", th: "ของขวัญ / ไลฟ์สไตล์" },
    shortDescription: {
      en: "Build a personal surprise page — letter, photo gallery, camera booth, gacha and mini-games — for birthdays, Valentine's, apologies or proposals, then share it with one link.",
      th: "สร้างหน้าเซอร์ไพรส์ส่วนตัว — จดหมาย อัลบั้มรูป ตู้ถ่ายรูป กาชา และมินิเกม — สำหรับวันเกิด วาเลนไทน์ ขอโทษ หรือขอแต่งงาน แล้วส่งให้คนพิเศษด้วยลิงก์เดียว"
    },
    problem: {
      en: "It started as a one-off birthday website I hand-coded for someone special. People loved it, but every new surprise meant writing code again.",
      th: "เริ่มจากเว็บเซอร์ไพรส์วันเกิดที่ผมเขียนเองให้คนพิเศษ คนที่เห็นชอบมาก แต่ทุกครั้งที่อยากทำให้คนใหม่ต้องเขียนโค้ดใหม่ทั้งหมด"
    },
    solution: {
      en: "Turned it into a builder: pick an occasion, fill in sections in a creator dashboard, and the viewer gets a themed, animated experience. 8 occasion flows, each with its own layout, navigation style and effects.",
      th: "ต่อยอดเป็นระบบ Builder: เลือกโอกาส กรอกข้อมูลในหน้า Creator แล้วผู้รับจะได้ประสบการณ์ที่มีธีมและอนิเมชั่นของตัวเอง มี 8 Flow แต่ละแบบมี Layout รูปแบบการเลื่อน และเอฟเฟกต์ไม่ซ้ำกัน"
    },
    features: {
      en: [
        "8 occasion flows: Valentine, Birthday, Apology, Prank, Proposal, Long distance, Congratulations, Graduation",
        "Creator dashboard with auto-save",
        "Letter, photo gallery and camera booth sections",
        "Gacha, sticker strips and interactive mini-games",
        "Per-flow themes, layouts and particle effects",
        "Share by link / experience code",
        "TH / EN interface",
        "Premium module gating (paywall-ready)"
      ],
      th: [
        "8 Flow: วาเลนไทน์ วันเกิด ขอโทษ แกล้ง ขอแต่งงาน ทางไกล แสดงความยินดี รับปริญญา",
        "หน้า Creator พร้อม Auto-save",
        "จดหมาย อัลบั้มรูป และตู้ถ่ายรูปจากกล้อง",
        "กาชา สติกเกอร์ และมินิเกม",
        "ธีม Layout และเอฟเฟกต์แยกตาม Flow",
        "แชร์ด้วยลิงก์ / รหัสประสบการณ์",
        "รองรับภาษาไทย / อังกฤษ",
        "ระบบล็อกโมดูล Premium (พร้อมต่อระบบชำระเงิน)"
      ]
    },
    impact: {
      en: "Shows product thinking beyond back-office work: animation-heavy UI, a modular flow engine and a freemium model. Demo data only.",
      th: "แสดงฝีมือด้านโปรดักต์นอกเหนือจากระบบหลังบ้าน: UI ที่มีอนิเมชั่นเยอะ Flow Engine แบบโมดูล และโมเดล Freemium ใช้ข้อมูลตัวอย่างเท่านั้น"
    },
    techStack: ["React", "TypeScript", "Zustand", "Framer Motion", "Tailwind CSS", "Zod"],
    image: "/images/demos/reyours.png",
    liveUrl: "/demos/reyours/index.html#/demo",
    githubUrl: null
  },
  {
    id: 1,
    slug: "procurement-workflow-system",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2024–26",
    name: { en: "Purchase Request → Purchase Order (PR-PO)", th: "ระบบจัดซื้อ PR → PO" },
    type: { en: "Internal Business System / Procurement", th: "ระบบภายในองค์กร / งานจัดซื้อ" },
    role: { en: "Lead developer & module owner", th: "ผู้พัฒนาหลักและเจ้าของระบบ" },
    domain: { en: "Procurement / ERP", th: "จัดซื้อ / ERP" },
    shortDescription: {
      en: "End-to-end purchasing: create PR, compare supplier prices, draft PO, multi-step approval, then post to the ERP — replacing paper, chat and spreadsheets.",
      th: "ระบบจัดซื้อครบวงจร: สร้าง PR เปรียบเทียบราคา Supplier ร่าง PO อนุมัติหลายขั้น แล้วส่งเข้า ERP — แทนกระดาษ แชท และ Excel"
    },
    problem: {
      en: "Purchasing data lived in the ERP, chat threads, paper forms and spreadsheets. Buyers chased approvals by hand and keyed the same PO into the ERP twice.",
      th: "ข้อมูลจัดซื้ออยู่กระจายทั้งใน ERP แชท กระดาษ และ Excel ฝ่ายจัดซื้อต้องตามอนุมัติเอง และคีย์ PO ซ้ำลง ERP อีกรอบ"
    },
    solution: {
      en: "One web workflow from PR to PO with supplier price comparison, configurable multi-step approval, preflight validation, and ERP proxy APIs so documents post straight into the ERP.",
      th: "Workflow เดียวตั้งแต่ PR ถึง PO มีเปรียบเทียบราคา Supplier ตั้งค่าขั้นอนุมัติได้ ตรวจข้อมูลก่อนส่ง (Preflight) และ API ตัวกลางที่ส่งเอกสารเข้า ERP โดยตรง"
    },
    features: {
      en: [
        "PR → price comparison → draft PO → approval → ERP",
        "Configurable multi-step approval workflow",
        "7 ERP APIs (suppliers, warehouses, departments, currencies…)",
        "Preflight validation before posting to ERP",
        "All-or-nothing ERP posting (transactions)",
        "Currency fallback and VAT calculation",
        "Excel / CSV export",
        "Approval notifications with links"
      ],
      th: [
        "PR → เปรียบเทียบราคา → ร่าง PO → อนุมัติ → ERP",
        "ตั้งค่าขั้นตอนอนุมัติหลายขั้นได้",
        "เชื่อม ERP 7 API (Supplier, คลัง, แผนก, สกุลเงิน…)",
        "ตรวจสอบข้อมูลก่อนส่งเข้า ERP (Preflight)",
        "ส่งเข้า ERP แบบครบทั้งชุด (Transaction)",
        "รองรับหลายสกุลเงินและคำนวณ VAT",
        "Export Excel / CSV",
        "แจ้งเตือนพร้อมลิงก์อนุมัติ"
      ]
    },
    impact: {
      en: "Used daily by the purchasing team. Cut PR status page load from 3–5 minutes to 5–10 seconds, and wrapped ERP posting in transactions so documents post all-or-nothing.",
      th: "ฝ่ายจัดซื้อใช้งานทุกวัน ทำให้หน้าสถานะ PR โหลดจาก 3–5 นาที เหลือ 5–10 วินาที และใช้ Transaction ตอนส่งเข้า ERP ให้เอกสารเข้าครบหรือไม่เข้าเลย"
    },
    metrics: [
      { value: "81", label: { en: "Features shipped", th: "ฟีเจอร์" } },
      { value: "7", label: { en: "ERP APIs integrated", th: "ERP API ที่เชื่อม" } },
      { value: "3–5m→10s", label: { en: "PR status page", th: "หน้าสถานะ PR" } }
    ],
    techStack: ["Laravel 8", "PHP", "SQL Server", "Vue.js", "Blade", "ERP API"],
    mockKey: "procurement",
    demoKey: "pr-tracker",
    headlineResult: {
      en: "81 features · 7 ERP APIs · PR status page 3–5 min → 5–10 s",
      th: "81 ฟีเจอร์ · เชื่อม ERP 7 API · หน้าสถานะ PR จาก 3–5 นาที เหลือ 5–10 วิ"
    }
  },
  {
    id: 2,
    slug: "steel-production-tracking",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Production Tracking", th: "ระบบจัดการการผลิต" },
    type: { en: "Manufacturing / Shop-floor System", th: "ระบบการผลิต / หน้างานโรงงาน" },
    role: { en: "Lead developer & module owner", th: "ผู้พัฒนาหลักและเจ้าของระบบ" },
    domain: { en: "Manufacturing", th: "การผลิต" },
    shortDescription: {
      en: "Tracks steel from master coil → baby coil → finished goods, with worker check-in, machine dashboards, shift summaries, stock counts and yield reports.",
      th: "ติดตามเหล็กตั้งแต่ Master Coil → Baby Coil → สินค้าสำเร็จรูป พร้อมเช็คอินพนักงาน หน้าจอเครื่องจักร สรุปยอดกะ นับสต็อก และรายงาน Yield"
    },
    problem: {
      en: "Production moved through several stages, shifts and lots. Paper records made it hard to trace a finished bundle back to its raw coil, and stock counts didn't match.",
      th: "การผลิตผ่านหลายขั้นตอน หลายกะ หลายล็อต การจดกระดาษทำให้ย้อนกลับจากสินค้าสำเร็จรูปไปหาคอยล์ต้นทางยาก และยอดนับสต็อกไม่ตรงกัน"
    },
    solution: {
      en: "A shop-floor web system where every stage creates a traceable record, leaders see live machine and shift dashboards, and stock counting is consolidated into one flow.",
      th: "ระบบหน้างานที่ทุกขั้นตอนสร้างข้อมูลที่ตรวจย้อนกลับได้ หัวหน้าเห็น Dashboard เครื่องจักรและยอดกะแบบสด และรวมการนับสต็อกไว้ในขั้นตอนเดียว"
    },
    features: {
      en: [
        "Master coil (raw material) registration",
        "Baby coil (semi-finished) slitting records",
        "Finished-goods manufacturing with weights & images",
        "Worker check-in / check-out per machine",
        "Leader machine dashboard & shift summary",
        "Consolidated stock counting",
        "Lot search API for full traceability",
        "Yield reports"
      ],
      th: [
        "ลงทะเบียน Master Coil (วัตถุดิบ)",
        "บันทึก Baby Coil (กึ่งสำเร็จรูป)",
        "ผลิตสินค้าสำเร็จรูป พร้อมน้ำหนักและรูปภาพ",
        "เช็คอิน / เช็คเอาท์พนักงานรายเครื่อง",
        "Dashboard เครื่องจักรและสรุปยอดกะสำหรับหัวหน้า",
        "ระบบนับสต็อกแบบรวมศูนย์",
        "API ค้นหาล็อตเพื่อตรวจสอบย้อนกลับ",
        "รายงาน Yield"
      ]
    },
    impact: {
      en: "The largest module of the platform, used on the factory floor every shift. Full traceability from raw coil to finished bundle.",
      th: "เป็นโมดูลที่ใหญ่ที่สุดของแพลตฟอร์ม ใช้งานในไลน์ผลิตทุกกะ ตรวจสอบย้อนกลับได้ตั้งแต่คอยล์ดิบถึงสินค้าสำเร็จรูป"
    },
    metrics: [
      { value: "200+", label: { en: "Routes", th: "Routes" } },
      { value: "24+", label: { en: "Database tables", th: "ตารางฐานข้อมูล" } },
      { value: "3", label: { en: "Production stages", th: "ขั้นตอนการผลิต" } }
    ],
    techStack: ["Laravel 8", "PHP", "SQL Server", "Vue.js", "Blade", "REST API"],
    mockKey: "steelwork",
    demoKey: "steel-trace",
    headlineResult: {
      en: "Raw coil → finished goods, traceable on every shift",
      th: "ตรวจย้อนกลับได้ตั้งแต่คอยล์ดิบถึงสินค้าสำเร็จรูป ทุกกะ"
    }
  },
  {
    id: 9,
    slug: "transport-bidding-tracking",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Transport Bidding & Tracking", th: "ระบบจัดหาและติดตามงานขนส่ง" },
    type: { en: "Logistics / Carrier Management", th: "โลจิสติกส์ / จัดการผู้ขนส่ง" },
    role: { en: "Full stack developer (contributor)", th: "Full Stack Developer (ร่วมพัฒนา)" },
    domain: { en: "Logistics", th: "ขนส่ง" },
    shortDescription: {
      en: "Post a delivery job, let carriers bid, pick the best price, then follow the job to delivery with documents and proof-of-delivery files.",
      th: "ประกาศงานขนส่ง ให้ผู้ขนส่งเสนอราคา เลือกราคาที่ดีที่สุด แล้วติดตามงานจนส่งถึงปลายทางพร้อมเอกสารและหลักฐานการส่ง"
    },
    problem: {
      en: "Finding trucks meant phoning several carriers and comparing quotes in chat. There was no record of who offered what, or where each delivery stood.",
      th: "การหารถต้องโทรหาผู้ขนส่งหลายเจ้าและเทียบราคาในแชท ไม่มีบันทึกว่าใครเสนอราคาเท่าไร หรืองานแต่ละงานอยู่สถานะไหน"
    },
    solution: {
      en: "A job board for transport: each job has route, date, truck type and size; registered carriers submit prices; the company selects a winner and tracks status through to delivery.",
      th: "บอร์ดงานขนส่ง: แต่ละงานมีต้นทาง-ปลายทาง วันเวลา ประเภทรถ และขนาด ผู้ขนส่งที่ลงทะเบียนเสนอราคาได้ บริษัทเลือกผู้ชนะ และติดตามสถานะจนส่งสำเร็จ"
    },
    features: {
      en: [
        "Transport jobs with route, date/time, truck type and size",
        "Carrier registration and price bidding",
        "Bid comparison and winner selection",
        "Status tracking through to delivery",
        "Proof-of-delivery file uploads",
        "PromptPay QR generation for payment"
      ],
      th: [
        "สร้างงานขนส่ง ระบุเส้นทาง วันเวลา ประเภทรถ และขนาด",
        "ผู้ขนส่งลงทะเบียนและเสนอราคา",
        "เปรียบเทียบราคาและเลือกผู้ชนะ",
        "ติดตามสถานะจนส่งสำเร็จ",
        "อัปโหลดหลักฐานการส่งสินค้า",
        "สร้าง QR พร้อมเพย์สำหรับชำระเงิน"
      ]
    },
    impact: {
      en: "Quotes and decisions are recorded in one place instead of scattered phone calls and chats.",
      th: "ราคาเสนอและการตัดสินใจถูกบันทึกไว้ที่เดียว แทนการโทรและแชทที่กระจัดกระจาย"
    },
    techStack: ["Laravel 8", "PHP", "SQL Server", "Blade", "PromptPay QR"],
    mockKey: "transport",
    demoKey: "transport-bid"
  },
  {
    id: 6,
    slug: "messaging-approval-notification-system",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Notifications & Chat Approvals", th: "ระบบแจ้งเตือนและอนุมัติผ่านแชท" },
    type: { en: "Workflow Automation / Integration", th: "Workflow Automation / Integration" },
    role: { en: "Full stack & integration developer", th: "Full Stack / Integration Developer" },
    domain: { en: "Integration", th: "การเชื่อมต่อระบบ" },
    shortDescription: {
      en: "Routes approval requests, production alerts and system events to the right LINE, Discord or Telegram group — with approval links managers can tap from chat.",
      th: "ส่งคำขออนุมัติ แจ้งเตือนการผลิต และเหตุการณ์ในระบบไปยังกลุ่ม LINE / Discord / Telegram ที่ถูกต้อง พร้อมลิงก์ให้ผู้จัดการกดอนุมัติจากแชทได้ทันที"
    },
    problem: {
      en: "Managers missed approvals buried in long chat threads, and staff had to remind them manually. Production issues reached the right people too late.",
      th: "ผู้จัดการพลาดคำขออนุมัติที่จมอยู่ในแชทยาวๆ พนักงานต้องคอยทวงเอง และปัญหาในไลน์ผลิตไปถึงคนที่ต้องแก้ช้าเกินไป"
    },
    solution: {
      en: "A notification layer shared by all modules: structured messages, per-group tokens managed by admins, and deep links straight to the approval screen.",
      th: "ระบบแจ้งเตือนกลางที่ทุกโมดูลใช้ร่วมกัน: ข้อความมีโครงสร้าง แอดมินจัดการ Token รายกลุ่มได้เอง และลิงก์พาไปหน้าอนุมัติโดยตรง"
    },
    features: {
      en: [
        "LINE Notify, Discord and Telegram channels",
        "Admin page for group tokens",
        "Approval links that open the right document",
        "Production alerts per line / shift",
        "LINE webhook handling",
        "Delivery logging"
      ],
      th: [
        "ส่งผ่าน LINE Notify, Discord และ Telegram",
        "หน้าแอดมินจัดการ Token รายกลุ่ม",
        "ลิงก์อนุมัติที่เปิดเอกสารที่ถูกต้อง",
        "แจ้งเตือนการผลิตแยกตามไลน์ / กะ",
        "รองรับ LINE Webhook",
        "บันทึกประวัติการส่ง"
      ]
    },
    impact: {
      en: "Approvals happen from chat in one tap, and alerts reach the responsible group automatically.",
      th: "อนุมัติได้จากแชทในคลิกเดียว และแจ้งเตือนถึงกลุ่มที่รับผิดชอบโดยอัตโนมัติ"
    },
    metrics: [
      { value: "3", label: { en: "Chat channels", th: "ช่องทางแชท" } },
      { value: "1-tap", label: { en: "Approval from chat", th: "อนุมัติจากแชท" } },
      { value: "All", label: { en: "Modules connected", th: "โมดูลที่เชื่อม" } }
    ],
    techStack: ["Laravel 8", "PHP", "LINE Notify", "LINE Webhook", "Discord", "Telegram"],
    mockKey: "line-approval",
    demoKey: "line-notify"
  },
  {
    id: 10,
    slug: "store-requisition",
    category: "case-study",
    featured: false,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Store Requisition", th: "ระบบเบิกสินค้า" },
    type: { en: "Inventory / Requisition Workflow", th: "คลังสินค้า / Workflow การเบิก" },
    role: { en: "Module owner", th: "เจ้าของระบบ" },
    domain: { en: "Warehouse / ERP", th: "คลังสินค้า / ERP" },
    shortDescription: {
      en: "Staff request items from the store; requests move draft → pending → approved → packing → issued and post to the ERP automatically.",
      th: "พนักงานขอเบิกของจากสโตร์ คำขอเดินตามสถานะ ร่าง → รออนุมัติ → อนุมัติ → จัดของ → จ่ายแล้ว และส่งเข้า ERP อัตโนมัติ"
    },
    problem: {
      en: "Paper requisitions were lost or approved late, and the store had no clear queue of what to pack.",
      th: "ใบเบิกกระดาษหายหรืออนุมัติช้า และสโตร์ไม่มีคิวชัดเจนว่าต้องจัดของอะไรก่อน"
    },
    solution: {
      en: "An approval workflow with a packing queue for the store, automatic cancellation of uncollected requests, and ERP document posting.",
      th: "Workflow อนุมัติพร้อมคิวจัดของสำหรับสโตร์ ยกเลิกอัตโนมัติถ้าไม่มารับ และส่งเอกสารเข้า ERP"
    },
    features: {
      en: ["5-state approval workflow", "Packing queue for store staff", "Auto-cancel after 3 days if not collected", "ERP posting (2 document types)", "Requisition history"],
      th: ["Workflow อนุมัติ 5 สถานะ", "คิวจัดของสำหรับสโตร์", "ยกเลิกอัตโนมัติหากไม่มารับภายใน 3 วัน", "ส่งเอกสารเข้า ERP (2 ประเภท)", "ประวัติการเบิก"]
    },
    impact: {
      en: "Requisitions are tracked from request to issue, and stock movements reach the ERP without re-keying.",
      th: "ติดตามการเบิกได้ตั้งแต่ขอจนจ่ายของ และความเคลื่อนไหวสต็อกเข้า ERP โดยไม่ต้องคีย์ซ้ำ"
    },
    techStack: ["Laravel 8", "PHP", "SQL Server", "Blade", "ERP API"],
    mockKey: "store-req",
    demoKey: "store-req"
  },
  {
    id: 11,
    slug: "hr-ot-leave",
    category: "case-study",
    featured: false,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "HR: Overtime & Leave", th: "ระบบ HR ลางาน & OT" },
    type: { en: "HR / Approval Workflow", th: "HR / Workflow อนุมัติ" },
    role: { en: "Module owner", th: "เจ้าของระบบ" },
    domain: { en: "Human Resources", th: "บุคคล" },
    shortDescription: {
      en: "Leave requests, overtime, yearly leave rights and manager approvals for the whole company.",
      th: "ระบบขอลา ขอ OT สิทธิ์วันลารายปี และการอนุมัติของหัวหน้า สำหรับพนักงานทั้งบริษัท"
    },
    problem: {
      en: "Leave and OT forms were on paper, rights were tracked in spreadsheets, and HR spent hours reconciling them each month.",
      th: "ใบลาและใบ OT เป็นกระดาษ สิทธิ์วันลาเก็บใน Excel และ HR ต้องใช้เวลาหลายชั่วโมงกระทบยอดทุกเดือน"
    },
    solution: {
      en: "Online requests with manager approval, automatic leave-right balances and HR reports.",
      th: "ยื่นคำขอออนไลน์ หัวหน้าอนุมัติ คำนวณสิทธิ์วันลาคงเหลืออัตโนมัติ และมีรายงานสำหรับ HR"
    },
    features: {
      en: ["Leave requests by type", "Overtime requests", "Yearly leave rights & balances", "Manager approval", "Employee management", "Bulk leave-right import"],
      th: ["ขอลาแยกประเภท", "ขอ OT", "สิทธิ์วันลารายปีและยอดคงเหลือ", "หัวหน้าอนุมัติ", "จัดการข้อมูลพนักงาน", "นำเข้าสิทธิ์วันลาแบบชุด"]
    },
    impact: {
      en: "Used daily company-wide; 77 routes in one module.",
      th: "ใช้งานทุกวันทั้งบริษัท มี 77 routes ในโมดูลเดียว"
    },
    techStack: ["Laravel 8", "PHP", "SQL Server", "Blade"],
    mockKey: "hr-ot",
    demoKey: "leave-ot"
  },
  {
    id: 4,
    slug: "field-installation-management",
    category: "case-study",
    featured: false,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Builder / Installation Management", th: "ระบบงานติดตั้งและผู้รับเหมา" },
    type: { en: "Field Operations / Construction", th: "งานภาคสนาม / ก่อสร้าง" },
    role: { en: "Module owner", th: "เจ้าของระบบ" },
    domain: { en: "Field Operations", th: "งานติดตั้ง" },
    shortDescription: {
      en: "Contracts, installation jobs, delivery notes, bills of lading and fast purchase orders for the installation team and foremen.",
      th: "สัญญาลูกหนี้ งานติดตั้ง ใบส่งของ ใบขนสินค้า และสั่งซื้อด่วน สำหรับทีมติดตั้งและโฟร์แมน"
    },
    problem: {
      en: "Installation jobs, materials and delivery documents were coordinated between office and site by phone, causing duplicate orders.",
      th: "งานติดตั้ง วัสดุ และเอกสารส่งของประสานงานระหว่างออฟฟิศกับหน้างานทางโทรศัพท์ ทำให้สั่งของซ้ำ"
    },
    solution: {
      en: "A shared system for office and foremen with validation that prevents duplicate project orders.",
      th: "ระบบกลางสำหรับออฟฟิศและโฟร์แมน พร้อมตรวจสอบป้องกันคำสั่งงานซ้ำ"
    },
    features: {
      en: ["Debtor contracts", "Installation jobs", "Delivery notes & bills of lading", "Fast purchase orders", "Duplicate-order prevention"],
      th: ["สัญญาลูกหนี้", "งานติดตั้ง", "ใบส่งของและใบขนสินค้า", "สั่งซื้อด่วน", "ป้องกันคำสั่งซ้ำ"]
    },
    impact: {
      en: "Used daily by the installation team and foremen.",
      th: "ทีมติดตั้งและโฟร์แมนใช้งานทุกวัน"
    },
    techStack: ["Laravel 8", "PHP", "SQL Server", "Blade"],
    mockKey: "field-install",
    demoKey: "field-install"
  },
  {
    id: 12,
    slug: "maintenance-repair-system",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Maintenance & Repair Requests", th: "ระบบแจ้งซ่อมและซ่อมบำรุง" },
    type: { en: "Maintenance / Facilities", th: "ซ่อมบำรุง / อาคารและเครื่องจักร" },
    role: { en: "Full stack developer", th: "Full Stack Developer" },
    domain: { en: "Maintenance", th: "ซ่อมบำรุง" },
    shortDescription: {
      en: "Staff report a broken asset, a supervisor approves, the repair team takes the job, works it and closes it with the cause — every step time-stamped.",
      th: "พนักงานแจ้งซ่อมจากทะเบียนทรัพย์สิน หัวหน้าอนุมัติ ทีมช่างรับงาน ซ่อม และปิดงานพร้อมบันทึกสาเหตุ ทุกขั้นตอนมีเวลาบันทึกไว้"
    },
    problem: {
      en: "Repair requests came by phone and chat, so jobs were forgotten, nobody knew who was fixing what, and there was no repair history per machine.",
      th: "การแจ้งซ่อมมาทางโทรศัพท์และแชท งานตกหล่น ไม่รู้ว่าใครกำลังซ่อมอะไร และไม่มีประวัติการซ่อมของแต่ละเครื่อง"
    },
    solution: {
      en: "One request form linked to the asset registry, an approval step, a repair job board for technicians and a full status history.",
      th: "ฟอร์มแจ้งซ่อมเดียวที่ผูกกับทะเบียนทรัพย์สิน มีขั้นตอนอนุมัติ กระดานงานสำหรับช่าง และประวัติสถานะครบทุกขั้น"
    },
    features: {
      en: [
        "Repair request linked to the asset registry",
        "Supervisor approve / reject",
        "Repair team receives, starts and completes jobs",
        "Assign technicians per job",
        "Forward to an outside contractor or mark as cannot repair",
        "Reopen closed jobs",
        "Comments and photo attachments",
        "Printable repair job sheet"
      ],
      th: [
        "แจ้งซ่อมโดยเลือกจากทะเบียนทรัพย์สิน",
        "หัวหน้าอนุมัติ / ไม่อนุมัติ",
        "ทีมช่างรับงาน เริ่มซ่อม และปิดงาน",
        "กำหนดช่างผู้รับผิดชอบรายงาน",
        "ส่งซ่อมภายนอก หรือบันทึกว่าซ่อมไม่ได้",
        "เปิดงานที่ปิดแล้วใหม่ได้",
        "คอมเมนต์และแนบรูปภาพ",
        "พิมพ์ใบงานซ่อม"
      ]
    },
    impact: {
      en: "Every repair has an owner and a history, so supervisors can see open jobs at a glance.",
      th: "งานซ่อมทุกงานมีผู้รับผิดชอบและประวัติ หัวหน้าเห็นงานค้างได้ทันที"
    },
    techStack: ["Laravel", "PHP", "SQL Server", "Blade"],
    mockKey: "maint",
    demoKey: "maint-repair"
  },
  {
    id: 3,
    slug: "barcode-warehouse-system",
    category: "case-study",
    featured: true,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Barcode Warehouse (WMS)", th: "ระบบคลังสินค้าด้วยบาร์โค้ด (WMS)" },
    type: { en: "Warehouse / Inventory", th: "คลังสินค้า / สต็อก" },
    role: { en: "Full stack developer (contributor)", th: "Full Stack Developer (ร่วมพัฒนา)" },
    domain: { en: "Warehouse", th: "คลังสินค้า" },
    shortDescription: {
      en: "QR / barcode tags for products, shift-based scanning jobs, lot and SKU tracking, stock confirmation and transfer to warehouse.",
      th: "แท็ก QR / บาร์โค้ดสินค้า งานสแกนแยกตามกะ ติดตามล็อตและ SKU ยืนยันสต็อก และโอนเข้าคลัง"
    },
    problem: {
      en: "Warehouse staff recorded tags and lots by hand, so stock and lot movement were hard to confirm.",
      th: "พนักงานคลังจดแท็กและล็อตด้วยมือ ทำให้ยืนยันสต็อกและการเคลื่อนไหวล็อตได้ยาก"
    },
    solution: {
      en: "Scan-based recording with printed tags, shift jobs and stock confirmation screens.",
      th: "บันทึกด้วยการสแกน พิมพ์แท็ก งานแยกตามกะ และหน้าจอยืนยันสต็อก"
    },
    features: {
      en: ["QR / barcode tag printing", "Shift-based scanning jobs", "Lot & SKU tracking", "Stock confirmation", "Transfer to warehouse", "WMS reports"],
      th: ["พิมพ์แท็ก QR / บาร์โค้ด", "งานสแกนแยกตามกะ", "ติดตามล็อตและ SKU", "ยืนยันสต็อก", "โอนเข้าคลัง", "รายงาน WMS"]
    },
    impact: {
      en: "Barcode traceability for warehouse movements, used daily.",
      th: "ตรวจสอบย้อนกลับการเคลื่อนไหวคลังด้วยบาร์โค้ด ใช้งานทุกวัน"
    },
    techStack: ["Laravel", "PHP", "SQL Server", "Blade", "QR / Barcode"],
    mockKey: "wms",
    demoKey: "wms-scan"
  },
  {
    id: 5,
    slug: "export-document-system",
    category: "case-study",
    featured: false,
    nda: true,
    status: "live",
    year: "2021–26",
    name: { en: "Export Documents", th: "ระบบเอกสารส่งออก" },
    type: { en: "International Sales / Export", th: "ขายต่างประเทศ / ส่งออก" },
    role: { en: "Full stack developer (contributor)", th: "Full Stack Developer (ร่วมพัฒนา)" },
    domain: { en: "Export", th: "ส่งออก" },
    shortDescription: {
      en: "Proforma and commercial invoices, export SKU master, payment terms and shipping data for international customers.",
      th: "Proforma Invoice, Commercial Invoice, SKU สำหรับส่งออก เงื่อนไขชำระเงิน และข้อมูลขนส่งสำหรับลูกค้าต่างประเทศ"
    },
    problem: {
      en: "Export documents were prepared manually and often didn't match order data.",
      th: "เอกสารส่งออกทำด้วยมือ และมักไม่ตรงกับข้อมูลคำสั่งซื้อ"
    },
    solution: {
      en: "Structured export data and document generation from a single source.",
      th: "จัดโครงสร้างข้อมูลส่งออกและสร้างเอกสารจากแหล่งข้อมูลเดียว"
    },
    features: {
      en: ["Proforma invoice", "Commercial invoice", "Export SKU master", "Payment terms & shipping info", "PDF export"],
      th: ["Proforma Invoice", "Commercial Invoice", "SKU สำหรับส่งออก", "เงื่อนไขชำระเงินและข้อมูลขนส่ง", "Export PDF"]
    },
    impact: {
      en: "Fewer mismatches between order data and export documents.",
      th: "ลดความไม่ตรงกันระหว่างข้อมูลคำสั่งซื้อและเอกสารส่งออก"
    },
    techStack: ["Laravel", "PHP", "SQL Server", "mPDF"],
    mockKey: "export",
    demoKey: "export-docs"
  }
]
