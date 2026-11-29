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
    overview: {
      en: "A front-desk and back-office system for massage shops, spas and other businesses that charge by time. It runs on one tablet or iPad at the counter: staff open rooms, extend time and check out in a few taps, while the owner sees sales, profit and therapist pay behind a PIN. It works on a single device or in the cloud for multiple shops, with a built-in trial.",
      th: "ระบบหน้าร้านและหลังร้านสำหรับร้านนวด สปา และธุรกิจบริการที่คิดเงินตามเวลา ใช้บนแท็บเล็ตหรือ iPad เครื่องเดียวที่เคาน์เตอร์ พนักงานเปิดห้อง ต่อเวลา และคิดเงินได้ในไม่กี่แตะ ส่วนเจ้าของร้านดูยอดขาย กำไร และค่าหมอได้จากหน้าที่ล็อกด้วย PIN ใช้ได้ทั้งแบบเครื่องเดียว และแบบคลาวด์ที่รองรับหลายร้านพร้อมระบบทดลองใช้"
    },
    problem: {
      en: "Small massage shops track rooms, bookings and therapist pay on paper or in chat. Owners can't see daily profit, paying therapists fairly (commission, guarantees, tips, advances) takes hours of manual work, and when the till is short at closing there is no way to find out why.",
      th: "ร้านนวดเล็กๆ จดห้อง คิว และค่ามือหมอในกระดาษหรือแชท เจ้าของร้านไม่เห็นกำไรรายวัน การจ่ายค่าหมอ (ค่ามือ การันตี ทิป เบิกล่วงหน้า) ต้องนั่งคิดเองหลายชั่วโมง และตอนปิดร้านเมื่อเงินขาดหรือเกิน ก็หาสาเหตุไม่ได้"
    },
    solution: {
      en: "A single-screen front desk designed for staff of any age, with big touch targets. Every bill is tied to a room, a therapist and a shift. Commission, guarantees and tips are calculated automatically, shift close includes a banknote count against the system total, and anything touching money (voids, settings) needs the owner's PIN.",
      th: "หน้าร้านจอเดียวที่ออกแบบให้พนักงานทุกวัยใช้ได้ ปุ่มใหญ่ อ่านง่าย ทุกบิลผูกกับห้อง หมอ และรอบการทำงาน ระบบคำนวณค่ามือ การันตี และทิปให้อัตโนมัติ ปิดรอบมีขั้นตอนนับแบงก์เทียบกับยอดในระบบ และงานที่เกี่ยวกับเงิน เช่น ยกเลิกบิลหรือตั้งค่า ต้องใช้ PIN เจ้าของร้าน"
    },
    features: {
      en: [
        "Live room status: open / extend / check out",
        "Discounts, tips, cash, PromptPay QR and split payment",
        "Booking calendar per therapist with clash detection and booking alerts",
        "Therapist queue, clock in / out, cash advances",
        "4-step shift close with banknote count and expenses",
        "Sales / commission / profit reports (1, 7, 30 days) with charts",
        "Therapist pay: commission + daily guarantee + tips − advances, paid daily / weekly / monthly",
        "Voids and settings protected by the owner PIN",
        "Printable reports and data export",
        "Multi-shop cloud mode with a built-in trial"
      ],
      th: [
        "สถานะห้องแบบเรียลไทม์ เปิดห้อง / ต่อเวลา / คิดเงิน",
        "ส่วนลด ทิป เงินสด QR พร้อมเพย์ และแบ่งจ่าย",
        "ตารางจองคิวรายหมอ พร้อมเช็คเวลาชน และแจ้งเตือนลูกค้าจอง",
        "คิวหมอ เข้า-เลิกงาน เบิกเงินล่วงหน้า",
        "ปิดรอบ 4 ขั้นตอน พร้อมนับแบงก์และบันทึกรายจ่าย",
        "รายงานยอดขาย / ค่ามือ / กำไร (1, 7, 30 วัน) พร้อมกราฟ",
        "คำนวณค่าหมอ: ค่ามือ + การันตีรายวัน + ทิป − เบิก รอบจ่ายวัน / สัปดาห์ / เดือน",
        "ยกเลิกบิลและตั้งค่าต้องใช้ PIN เจ้าของร้าน",
        "พิมพ์รายงานและ Export ข้อมูล",
        "รองรับหลายร้านบนคลาวด์ พร้อมระบบทดลองใช้"
      ]
    },
    impact: {
      en: "Ready to sell to massage shops and similar service businesses, and easy to adapt for nail salons, barbers or physio clinics (\"therapist / room\" becomes \"stylist / chair\"). Try the demo with owner PIN 1234; demo data stays in your browser.",
      th: "ระบบพร้อมขายให้ร้านนวดและธุรกิจบริการที่คล้ายกัน และต่อยอดเป็นร้านทำเล็บ ร้านตัดผม หรือคลินิกกายภาพได้ง่าย (เปลี่ยน “หมอ / ห้อง” เป็น “ช่าง / เก้าอี้”) ลองเดโมได้ด้วยรหัสเจ้าของร้าน 1234 ข้อมูลในเดโมเก็บในเบราว์เซอร์ของคุณเท่านั้น"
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
    overview: {
      en: "A web app that lets anyone build a personal surprise page without code: pick an occasion, add a letter, photos and mini-games, then share it with one link. The recipient gets a themed, animated story that fits the occasion.",
      th: "เว็บแอปให้คนทั่วไปสร้างหน้าเซอร์ไพรส์ส่วนตัวได้เองโดยไม่ต้องเขียนโค้ด เลือกโอกาส ใส่จดหมาย รูปภาพ และมินิเกม แล้วส่งให้คนพิเศษด้วยลิงก์เดียว ผู้รับจะได้ประสบการณ์ที่มีธีม อนิเมชั่น และลำดับการเล่าเรื่องตามโอกาสนั้นๆ"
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
    overview: {
      en: "The purchasing system used every day by the purchasing team and every department: staff raise a purchase request (PR), buyers compare supplier prices, approvers sign off in order, and the purchase order (PO) posts to the ERP with no re-keying. I was the lead developer of the whole module: 81 features and 7 ERP APIs.",
      th: "ระบบจัดซื้อที่ฝ่ายจัดซื้อและทุกแผนกใช้งานทุกวัน ตั้งแต่พนักงานเปิดใบขอซื้อ (PR) จัดซื้อเปรียบเทียบราคา Supplier ผู้มีอำนาจอนุมัติตามลำดับ จนส่งใบสั่งซื้อ (PO) เข้า ERP โดยไม่ต้องคีย์ซ้ำ ผมเป็นผู้พัฒนาหลักของโมดูลนี้ทั้งระบบ มี 81 ฟีเจอร์ และเชื่อมกับ ERP 7 API"
    },
    problem: {
      en: "Purchasing data was spread across the ERP, chat threads, paper and spreadsheets. Requesting departments couldn't see where their PR stood, buyers chased each approver by hand and then keyed the PO into the ERP again — a source of mismatches — and the old PR status page took minutes to load.",
      th: "ข้อมูลจัดซื้ออยู่กระจายทั้งใน ERP แชท กระดาษ และ Excel แผนกที่ขอซื้อไม่รู้ว่าใบของตัวเองอยู่ขั้นไหน ฝ่ายจัดซื้อต้องตามอนุมัติเองทีละคน แล้วคีย์ PO ซ้ำลง ERP อีกรอบ ซึ่งเสี่ยงข้อมูลไม่ตรงกัน และหน้าสถานะ PR เดิมใช้เวลาโหลดหลายนาที"
    },
    solution: {
      en: "One workflow from PR to PO: multiple items per request, supplier price comparison, then a draft PO that runs through a configurable approval chain. Everyone tracks status on one page. Before posting, the system validates the data (preflight) and posts inside a transaction, so a document lands in the ERP completely or not at all.",
      th: "Workflow เดียวตั้งแต่ PR ถึง PO: เพิ่มสินค้าหลายรายการในใบเดียว จัดซื้อเปรียบเทียบราคา Supplier แล้วร่าง PO ส่งเข้าสายอนุมัติที่ตั้งค่าได้ ทุกคนติดตามสถานะได้จากหน้าเดียว ก่อนส่งเข้า ERP ระบบตรวจข้อมูล (Preflight) และส่งแบบ Transaction ให้เอกสารเข้าครบทั้งชุดหรือไม่เข้าเลย"
    },
    features: {
      en: [
        "Multi-item PRs, organised by department",
        "Supplier price comparison before drafting the PO",
        "Configurable multi-step approval chain",
        "PR status page with search and department filter",
        "7 ERP APIs (suppliers, warehouses, departments, currencies…)",
        "Preflight validation before posting to the ERP",
        "All-or-nothing ERP posting (transactions)",
        "Multi-currency with VAT calculation",
        "Approval notifications with direct links",
        "Excel / CSV export"
      ],
      th: [
        "สร้าง PR หลายรายการในใบเดียว แยกตามแผนก",
        "เปรียบเทียบราคา Supplier ก่อนร่าง PO",
        "สายอนุมัติหลายขั้น ตั้งค่าได้เอง",
        "หน้าติดตามสถานะ PR ค้นหาและกรองตามแผนก",
        "เชื่อม ERP 7 API (Supplier, คลัง, แผนก, สกุลเงิน…)",
        "ตรวจสอบข้อมูลก่อนส่งเข้า ERP (Preflight)",
        "ส่งเข้า ERP แบบครบทั้งชุด (Transaction)",
        "รองรับหลายสกุลเงินและคำนวณ VAT",
        "แจ้งเตือนพร้อมลิงก์อนุมัติ",
        "Export Excel / CSV"
      ]
    },
    impact: {
      en: "Used daily by the purchasing team. The PR status page went from 3–5 minutes to 5–10 seconds, and transactional ERP posting stopped documents from getting lost halfway.",
      th: "ฝ่ายจัดซื้อใช้งานทุกวัน หน้าสถานะ PR โหลดจาก 3–5 นาที เหลือ 5–10 วินาที และการส่งเข้า ERP แบบ Transaction ทำให้เอกสารไม่หายกลางทางอีก"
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
    overview: {
      en: "The shop-floor system used on every shift. It follows material from receipt through processing to finished goods, with screens for machine operators and a dashboard for shift leaders. It's the largest module of the platform (200+ routes, 24+ tables), and I was its lead developer.",
      th: "ระบบหน้างานของไลน์ผลิตที่ใช้ทุกกะ ติดตามวัตถุดิบตั้งแต่รับเข้า ผ่านการแปรรูป จนเป็นสินค้าสำเร็จรูป มีหน้าจอสำหรับพนักงานหน้าเครื่อง และ Dashboard สำหรับหัวหน้ากะ เป็นโมดูลที่ใหญ่ที่สุดของแพลตฟอร์ม (200+ routes, 24+ ตาราง) และผมเป็นผู้พัฒนาหลัก"
    },
    problem: {
      en: "Production ran through several stages, shifts and lots, all on paper. When a customer reported a problem, tracing a finished product back to its raw material was hard, leaders couldn't see each machine's output during the shift, and stock counts didn't match the system.",
      th: "การผลิตผ่านหลายขั้นตอน หลายกะ หลายล็อต ทุกอย่างจดในกระดาษ เมื่อลูกค้าแจ้งปัญหาสินค้า ย้อนกลับไปหาวัตถุดิบต้นทางได้ยาก หัวหน้าไม่เห็นยอดผลิตของแต่ละเครื่องระหว่างกะ และยอดนับสต็อกไม่ตรงกับระบบ"
    },
    solution: {
      en: "Every stage creates a lot linked to its parent lot, so searching any lot shows its full lineage. Operators check in per machine, leaders see live machine and shift totals, and stock counting is consolidated into one flow.",
      th: "ทุกขั้นตอนบันทึกเป็นล็อตที่ผูกกับล็อตต้นทาง ค้นหาล็อตใดก็ได้แล้วเห็นที่มาครบทั้งสาย พนักงานเช็คอินรายเครื่อง หัวหน้าเห็นยอดเครื่องจักรและยอดกะแบบสด และรวมการนับสต็อกไว้ในขั้นตอนเดียว"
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
    overview: {
      en: "A transport sourcing system where carriers bid for jobs. The company posts a job with route and truck details, registered carriers compete on price, and the chosen job is followed through to delivery. I worked on this module as part of the team.",
      th: "ระบบจัดหารถขนส่งแบบเปิดให้ผู้ขนส่งเสนอราคา บริษัทประกาศงานพร้อมรายละเอียดเส้นทางและประเภทรถ ผู้ขนส่งที่ลงทะเบียนไว้เสนอราคาแข่งกัน แล้วติดตามงานที่เลือกไปจนส่งถึงปลายทาง ผมร่วมพัฒนาโมดูลนี้กับทีม"
    },
    problem: {
      en: "Finding trucks meant phoning several carriers and comparing quotes in chat. There was no record of who offered what, why a carrier was chosen, or where each delivery stood, and delivery documents were scattered.",
      th: "การหารถต้องโทรหาผู้ขนส่งหลายเจ้าและเทียบราคาในแชท ไม่มีบันทึกว่าใครเสนอราคาเท่าไร ทำไมถึงเลือกเจ้านั้น และงานแต่ละงานอยู่สถานะไหน เอกสารและหลักฐานการส่งก็กระจายอยู่หลายที่"
    },
    solution: {
      en: "A transport job board: each job has route, date, truck type and size. Carriers bid in the system, the company compares and picks a winner, then tracks status and keeps proof of delivery on the job.",
      th: "บอร์ดงานขนส่ง: แต่ละงานมีต้นทาง-ปลายทาง วันเวลา ประเภทและขนาดรถ ผู้ขนส่งเสนอราคาผ่านระบบ บริษัทเปรียบเทียบแล้วเลือกผู้ชนะ จากนั้นติดตามสถานะและเก็บหลักฐานการส่งไว้กับงานนั้น"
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
    overview: {
      en: "A shared notification layer used by every module of the platform. It sends approval requests, production alerts and key events to the responsible chat group automatically, with links managers can tap to open and approve the document from their phone.",
      th: "ระบบแจ้งเตือนกลางที่ทุกโมดูลในแพลตฟอร์มใช้ร่วมกัน ส่งคำขออนุมัติ แจ้งเตือนการผลิต และเหตุการณ์สำคัญไปยังกลุ่มแชทที่รับผิดชอบโดยอัตโนมัติ พร้อมลิงก์ให้ผู้จัดการกดเปิดเอกสารและอนุมัติได้จากมือถือ"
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
    overview: {
      en: "The internal store requisition system. Staff raise a request linked to a repair job or project, it runs through the department's approval chain, the store packs from a queue and the requester signs for the items on screen; the system then posts the documents to the ERP. I owned this module.",
      th: "ระบบเบิกของจากสโตร์ภายในบริษัท พนักงานเปิดใบเบิกโดยอ้างอิงงานซ่อมหรือโครงการ ผ่านสายอนุมัติตามแผนก สโตร์จัดของตามคิว และผู้เบิกเซ็นรับของบนหน้าจอ จากนั้นระบบส่งเอกสารเข้า ERP เอง ผมเป็นเจ้าของโมดูลนี้"
    },
    problem: {
      en: "Requisitions were on paper and got lost or approved late. The store had no clear queue of what to pack first, packed items sat uncollected, and every issue had to be keyed into the ERP again.",
      th: "ใบเบิกเป็นกระดาษ หายบ้าง อนุมัติช้าบ้าง สโตร์ไม่มีคิวชัดเจนว่าต้องจัดของอะไรก่อน ของที่จัดไว้แล้วไม่มีใครมารับ และต้องคีย์การเบิกลง ERP ซ้ำอีกรอบ"
    },
    solution: {
      en: "A draft → pending → approved → packing → issued workflow with multi-level approval per department. The store works from a packing queue, partial issues roll into the next round, requests not collected within 3 days cancel automatically, and documents reach the ERP without re-keying.",
      th: "Workflow ร่าง → รออนุมัติ → อนุมัติ → จัดของ → จ่ายแล้ว พร้อมสายอนุมัติหลายระดับตามแผนก สโตร์มีคิวจัดของ รองรับการจ่ายบางส่วนแล้วจัดรอบถัดไป ใบที่ไม่มารับภายใน 3 วันถูกยกเลิกอัตโนมัติ และเอกสารเข้า ERP โดยไม่ต้องคีย์ซ้ำ"
    },
    features: {
      en: [
        "Requests linked to a repair job or project",
        "Multi-level approval per department",
        "Rejected requests can be edited and resubmitted",
        "Packing queue for store staff",
        "On-screen signature when collecting",
        "Partial issue, with the rest packed in the next round",
        "Auto-cancel when not collected within 3 days",
        "ERP posting (2 document types)",
        "Requisition history"
      ],
      th: [
        "สร้างใบเบิก อ้างอิงใบแจ้งซ่อมหรือโครงการ",
        "สายอนุมัติหลายระดับตามแผนก",
        "ไม่อนุมัติแล้วแก้ไขส่งใหม่ได้",
        "คิวจัดของสำหรับสโตร์",
        "ผู้เบิกเซ็นรับของบนหน้าจอ",
        "จ่ายบางส่วน แล้วจัดของรอบถัดไป",
        "ยกเลิกอัตโนมัติหากไม่มารับภายใน 3 วัน",
        "ส่งเอกสารเข้า ERP (2 ประเภท)",
        "ประวัติการเบิก"
      ]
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
    overview: {
      en: "The leave and overtime system used daily across the company. Staff submit requests online, managers approve on desktop or mobile, leave balances update automatically, and HR pulls reports without manual reconciliation. I owned this module (77 routes).",
      th: "ระบบลางานและ OT ที่พนักงานทั้งบริษัทใช้ทุกวัน พนักงานยื่นคำขอออนไลน์ หัวหน้าอนุมัติได้ทั้งบนคอมและมือถือ สิทธิ์วันลาคงเหลือคำนวณให้อัตโนมัติ และ HR ดึงรายงานได้โดยไม่ต้องกระทบยอดเอง ผมเป็นเจ้าของโมดูลนี้ (77 routes)"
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
      en: [
        "Leave requests by type, with attachments",
        "Overtime requests",
        "Yearly leave rights and balances, calculated automatically",
        "Manager approve / reject",
        "Mobile approval screen",
        "Substitute approvers",
        "Employee and permission-group management",
        "Bulk leave-right import"
      ],
      th: [
        "ขอลาแยกประเภท พร้อมแนบไฟล์ประกอบ",
        "ขอ OT",
        "สิทธิ์วันลารายปีและยอดคงเหลือ คำนวณอัตโนมัติ",
        "หัวหน้าอนุมัติ / ไม่อนุมัติ",
        "หน้าอนุมัติสำหรับมือถือ",
        "กำหนดผู้อนุมัติแทน",
        "จัดการข้อมูลพนักงานและกลุ่มสิทธิ์",
        "นำเข้าสิทธิ์วันลาแบบชุด"
      ]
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
    overview: {
      en: "A shared system between the office and the installation crews: open a project contract, confirm materials, order and ship them to site, then the crew confirms and closes the job. Foremen can raise fast purchase orders when something is missing, and the system blocks duplicate jobs and orders. I owned this module.",
      th: "ระบบกลางระหว่างออฟฟิศกับทีมติดตั้งหน้างาน ตั้งแต่เปิดสัญญาโครงการ ยืนยันรายการวัสดุ สั่งเบิกและส่งของไปหน้างาน จนทีมติดตั้งยืนยันและปิดงาน โฟร์แมนสั่งซื้อด่วนได้เมื่อของขาด และระบบกันไม่ให้เปิดงานหรือสั่งของซ้ำ ผมเป็นเจ้าของโมดูลนี้"
    },
    problem: {
      en: "Installation jobs, materials and delivery documents were coordinated between the office and site by phone, which led to duplicate jobs and orders, and nobody could see where each project stood.",
      th: "งานติดตั้ง วัสดุ และเอกสารส่งของประสานงานระหว่างออฟฟิศกับหน้างานทางโทรศัพท์ ทำให้เปิดงานซ้ำ สั่งของซ้ำ และไม่รู้ว่าแต่ละโครงการอยู่ขั้นไหน"
    },
    solution: {
      en: "Every project starts from a contract with a unique code and moves in steps: confirm materials → delivery note → site confirmation → close. Data posts to the ERP in phases that can be cancelled one by one, and the team is notified on LINE.",
      th: "ทุกโครงการเริ่มจากสัญญาที่มีรหัสไม่ซ้ำ เดินงานเป็นขั้นตอน: ยืนยันวัสดุ → ออกใบส่งของ → ทีมยืนยันหน้างาน → ปิดงาน ข้อมูลส่งเข้า ERP เป็นเฟสและยกเลิกรายเฟสได้ และแจ้งทีมที่เกี่ยวข้องผ่าน LINE"
    },
    features: {
      en: [
        "Debtor contracts / projects with duplicate-code check",
        "Material confirmation by product group",
        "Warehouse orders with destination site",
        "Delivery notes and bills of lading",
        "Fast purchase orders for missing items",
        "Phased ERP posting with per-phase cancel",
        "Team notifications on LINE",
        "Duplicate-order prevention"
      ],
      th: [
        "เปิดสัญญาลูกหนี้ / โครงการ พร้อมกันรหัสซ้ำ",
        "ยืนยันรายการวัสดุตามกลุ่มสินค้า",
        "สั่งเบิกคลังและเลือกหน้างานปลายทาง",
        "ใบส่งของและใบขนสินค้า",
        "สั่งซื้อด่วนเมื่อของขาดหน้างาน",
        "ส่งข้อมูลเข้า ERP เป็นเฟส ยกเลิกรายเฟสได้",
        "แจ้งเตือนทีมผ่าน LINE",
        "ป้องกันคำสั่งงานซ้ำ"
      ]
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
    overview: {
      en: "A repair request and maintenance system tied to the asset registry. Staff report a broken asset, a supervisor approves, technicians take and fix the job, then close it with the cause. Every step is time-stamped, so each asset builds a repair history. I worked on this module as part of the team.",
      th: "ระบบแจ้งซ่อมและซ่อมบำรุงที่ผูกกับทะเบียนทรัพย์สิน พนักงานแจ้งซ่อมจากเครื่องที่มีในระบบ หัวหน้าอนุมัติ ทีมช่างรับงานและซ่อม แล้วปิดงานพร้อมสาเหตุ ทุกขั้นมีเวลาบันทึก ทำให้แต่ละเครื่องมีประวัติการซ่อมย้อนหลัง ผมร่วมพัฒนาโมดูลนี้กับทีม"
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
    overview: {
      en: "A warehouse system built on tag scanning instead of handwriting: receiving, tag printing, put-away, issuing against delivery orders and stock counts. Every movement records lot and SKU. Used daily; I worked on it as part of the team.",
      th: "ระบบคลังสินค้าที่ใช้การสแกนแท็กแทนการจด ตั้งแต่รับเข้า พิมพ์แท็ก จัดเก็บ จ่ายออกตามใบส่งของ จนถึงตรวจนับสต็อก ทุกการเคลื่อนไหวบันทึกล็อตและ SKU ไว้ ใช้งานทุกวัน ผมร่วมพัฒนาโมดูลนี้กับทีม"
    },
    problem: {
      en: "Warehouse staff recorded tags and lots by hand, so nobody could confirm where stock was, counts didn't match the system and lot movements were hard to trace.",
      th: "พนักงานคลังจดแท็กและล็อตด้วยมือ ยืนยันไม่ได้ว่าของอยู่ตรงไหน ยอดนับสต็อกไม่ตรงกับระบบ และย้อนดูการเคลื่อนไหวของล็อตได้ยาก"
    },
    solution: {
      en: "Every pallet or box gets a system-printed tag. Receiving, issuing and counting are done by scanning, split into shift jobs, counts are confirmed against system stock, and every movement is logged.",
      th: "ทุกพาเลทหรือกล่องมีแท็กที่พิมพ์จากระบบ งานรับเข้า จ่ายออก และตรวจนับใช้การสแกน แยกงานตามกะ ยืนยันผลนับเทียบกับยอดในระบบ และเก็บประวัติทุกการเคลื่อนไหว"
    },
    features: {
      en: [
        "Receiving / issuing against documents",
        "QR / barcode tag printing",
        "Shift-based scanning jobs",
        "Stock counts by tag scan, with confirmation",
        "Lot and SKU tracking",
        "Delivery orders (DO) with file attachments",
        "Stock movement history",
        "Daily reports"
      ],
      th: [
        "รับเข้า / จ่ายออกตามเอกสาร",
        "พิมพ์แท็ก QR / บาร์โค้ด",
        "งานสแกนแยกตามกะ",
        "ตรวจนับสต็อกด้วยการสแกนแท็ก พร้อมยืนยันผล",
        "ติดตามล็อตและ SKU",
        "ใบส่งของ (DO) พร้อมแนบไฟล์",
        "ประวัติการเคลื่อนไหวสต็อก",
        "รายงานประจำวัน"
      ]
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
    overview: {
      en: "A document system for export sales: create a proforma invoice for the customer to confirm, then issue the commercial invoice and packing list from the same data, with payment terms and shipping details. I worked on this module as part of the team.",
      th: "ระบบเอกสารสำหรับงานขายต่างประเทศ สร้าง Proforma Invoice ให้ลูกค้ายืนยัน แล้วออก Commercial Invoice และ Packing List จากข้อมูลชุดเดียวกัน พร้อมเงื่อนไขชำระเงินและข้อมูลขนส่ง ผมร่วมพัฒนาโมดูลนี้กับทีม"
    },
    problem: {
      en: "Export documents were made by hand in spreadsheets, one by one. The proforma, commercial invoice and packing list often disagreed, and every order change meant editing several files.",
      th: "เอกสารส่งออกทำด้วยมือใน Excel ทีละใบ ข้อมูลใน Proforma, Commercial Invoice และ Packing List มักไม่ตรงกัน และต้องแก้หลายไฟล์ทุกครั้งที่ลูกค้าเปลี่ยนคำสั่งซื้อ"
    },
    solution: {
      en: "Order data lives in one place, with export SKUs from a shared master. Payment terms and deposit amounts are set once, every document is generated from that data, and each exports to PDF.",
      th: "เก็บข้อมูลคำสั่งซื้อไว้ที่เดียว ใช้ SKU สำหรับส่งออกจากฐานข้อมูลกลาง กำหนดเงื่อนไขชำระเงินและยอดมัดจำ แล้วสร้างเอกสารทุกใบจากข้อมูลชุดนั้น พร้อม Export เป็น PDF"
    },
    features: {
      en: [
        "Proforma invoice with line items",
        "Payment terms and deposit amount",
        "Commercial invoice with additional items",
        "Packing list",
        "Export SKU master",
        "Shipping details",
        "PDF export"
      ],
      th: [
        "Proforma Invoice พร้อมรายการสินค้า",
        "เงื่อนไขชำระเงินและยอดมัดจำ",
        "Commercial Invoice พร้อมรายการเพิ่มเติม",
        "Packing List",
        "SKU สำหรับส่งออก",
        "ข้อมูลขนส่ง",
        "Export PDF"
      ]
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
