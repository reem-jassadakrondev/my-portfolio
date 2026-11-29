// Seed data for the interactive re-creations of former-employer screens (NDA).
// Everything here is FAKE: people, suppliers, carriers, document numbers, machine
// and lot codes are invented. Only the workflow shape mirrors the real system.
// The real system's UI is Thai, so these demos are Thai-only on purpose.

export const prSteps = ['สร้าง PR', 'รอจัดซื้อ', 'เทียบราคา', 'อนุมัติ PO', 'นำเข้า ERP', 'รับสินค้า']

// Button label = the step it completes (step 4 → 5 is the ERP post, labelled in the component)
export const prActions = {
  1: 'ส่งให้จัดซื้อ',
  2: 'บันทึกผลเทียบราคา',
  3: 'อนุมัติ PO (ผู้บริหาร)',
  5: 'ยืนยันรับสินค้า',
}

export const prDepartments = ['ทั้งหมด', 'ควบคุมคุณภาพ', 'วิศวกรรมไฟฟ้า', 'ซ่อมบำรุง', 'คลังสินค้า']

export const prSeed = [
  {
    no: 'PR-D6905/031', date: '19/05', dept: 'ควบคุมคุณภาพ', step: 2, need: '25 พ.ค.',
    items: [{ name: 'ถุงมือผ้าเคลือบยาง', code: 'SKU-DEMO-1042', qty: 50 }, { name: 'แว่นตานิรภัย', code: 'SKU-DEMO-1088', qty: 20 }],
    supplier: 'ร้านวัสดุตัวอย่าง จำกัด',
  },
  {
    no: 'PR-D6905/027', date: '19/05', dept: 'วิศวกรรมไฟฟ้า', step: 5, need: '28 พ.ค.',
    items: [{ name: 'เบรกเกอร์ 3P 32A', code: 'SKU-DEMO-2210', qty: 6 }, { name: 'สายไฟ THW 4 sq.mm', code: 'SKU-DEMO-2301', qty: 3 }],
    supplier: 'บจก. อุปกรณ์ไฟฟ้าสมมติ', po: 'PO-DEMO-0266',
  },
  {
    no: 'PR-D6905/026', date: '18/05', dept: 'ซ่อมบำรุง', step: 3, need: '30 พ.ค.',
    items: [{ name: 'ลูกปืน 6205-2RS', code: 'SKU-DEMO-3120', qty: 12 }],
    supplier: 'หจก. อะไหล่ตัวอย่าง',
  },
  {
    no: 'PR-D6905/024', date: '18/05', dept: 'คลังสินค้า', step: 1, need: '02 มิ.ย.',
    items: [{ name: 'พาเลทพลาสติก 110x110', code: 'SKU-DEMO-4005', qty: 30 }, { name: 'ฟิล์มยืดพันพาเลท', code: 'SKU-DEMO-4012', qty: 40 }],
    supplier: 'บจก. แพ็คกิ้งสมมติ',
  },
  {
    no: 'PR-D6905/019', date: '17/05', dept: 'วิศวกรรมไฟฟ้า', step: 6, need: '20 พ.ค.',
    items: [{ name: 'หลอด LED High Bay 150W', code: 'SKU-DEMO-2402', qty: 8 }],
    supplier: 'บจก. อุปกรณ์ไฟฟ้าสมมติ', po: 'PO-DEMO-0251',
  },
]

export const steelSeed = {
  masters: [
    { id: 'MC-2605-01', spec: 'เหล็กม้วน GI 1.20 × 1219 มม.', kg: 5200, closed: false },
    { id: 'MC-2605-02', spec: 'เหล็กม้วน GI 0.80 × 1219 มม.', kg: 4800, closed: false },
  ],
  babies: [
    { id: 'MC-2605-01-B1', master: 'MC-2605-01', width: '182 มม.', kg: 776 },
    { id: 'MC-2605-01-B2', master: 'MC-2605-01', width: '182 มม.', kg: 776 },
  ],
  fgs: [{ id: 'FG-2605-0001', baby: 'MC-2605-01-B1', product: 'เหล็กรูปตัว C 4 ม.', pcs: 320, shift: 'A', machine: 'LINE-01' }],
}

export const steelProducts = ['เหล็กรูปตัว C 4 ม.', 'เหล็กฉาก L 3 ม.', 'เหล็กรูปตัว U 6 ม.']

export const transportJob = {
  no: 'TJ-DEMO-118',
  from: 'คลังสินค้า A (ต้นทาง)',
  to: 'ไซต์งานลูกค้า (ปลายทาง)',
  truck: '10 ล้อ · กระบะ 12 ม.',
  load: '14 ตัน · โครงเหล็ก 1,200 เส้น',
  when: 'พรุ่งนี้ 08:00',
}

export const carriers = [
  { name: 'ขนส่งตัวอย่าง A', rating: 4.8 },
  { name: 'ทรานสปอร์ตสมมติ B', rating: 4.5 },
  { name: 'โลจิสติกส์เดโม C', rating: 4.9 },
  { name: 'รถรับจ้างตัวอย่าง D', rating: 4.2 },
  { name: 'ขนส่งด่วนสมมติ E', rating: 4.6 },
]

export const transportPhases = ['ประกาศงาน', 'รับราคา', 'เลือกผู้ขนส่ง', 'กำลังขนส่ง', 'ส่งสำเร็จ']

export const lineGroups = [
  { code: 'IT', name: 'ทีมไอที', color: '#4C6EF5' },
  { code: 'PU', name: 'ฝ่ายจัดซื้อ', color: '#F59F00' },
  { code: 'MG', name: 'ผู้บริหาร (อนุมัติ PO)', color: '#E03131' },
  { code: 'PD', name: 'ทีมผลิต', color: '#495057' },
  { code: 'WH', name: 'คลังสินค้า', color: '#2F9E44' },
  { code: 'BU', name: 'ทีมช่างติดตั้ง', color: '#7048E8' },
]

// Maintenance request → approval → repair job (re-creation, fake data)
export const maintAssets = [
  { code: 'AS-DEMO-011', name: 'เครื่องปรับอากาศ ห้องประชุม 2' },
  { code: 'AS-DEMO-024', name: 'รถโฟล์คลิฟท์ คันที่ 3' },
  { code: 'AS-DEMO-037', name: 'ปั๊มน้ำ อาคาร B' },
  { code: 'AS-DEMO-052', name: 'เครื่องพิมพ์ ฝ่ายบัญชี' },
]

export const maintTechs = ['ช่างเอ (ไฟฟ้า)', 'ช่างบี (เครื่องกล)', 'ช่างซี (แอร์)']

export const maintSeed = [
  {
    no: 'MR-DEMO-0142', asset: 'AS-DEMO-024', symptom: 'เบรกไม่ค่อยอยู่ มีเสียงดังตอนจอด', urgent: true,
    dept: 'คลังสินค้า', status: 'repair', tech: 'ช่างบี (เครื่องกล)',
    log: [['แจ้งซ่อม', '08:12'], ['ส่งอนุมัติ', '08:13'], ['หัวหน้าอนุมัติ', '08:40'], ['ช่างรับงาน', '09:05'], ['เริ่มซ่อม', '09:20']],
  },
  {
    no: 'MR-DEMO-0141', asset: 'AS-DEMO-011', symptom: 'แอร์ไม่เย็น มีน้ำหยด', urgent: false,
    dept: 'ธุรการ', status: 'pending', tech: null,
    log: [['แจ้งซ่อม', 'เมื่อวาน 16:30'], ['ส่งอนุมัติ', 'เมื่อวาน 16:31']],
  },
  {
    no: 'MR-DEMO-0138', asset: 'AS-DEMO-052', symptom: 'กระดาษติดบ่อย', urgent: false,
    dept: 'บัญชี', status: 'done', tech: 'ช่างเอ (ไฟฟ้า)', cause: 'ลูกยางดึงกระดาษสึก เปลี่ยนใหม่',
    log: [['แจ้งซ่อม', '2 วันก่อน'], ['ส่งอนุมัติ', '2 วันก่อน'], ['หัวหน้าอนุมัติ', '2 วันก่อน'], ['ช่างรับงาน', 'เมื่อวาน'], ['เริ่มซ่อม', 'เมื่อวาน'], ['ปิดงาน', 'เมื่อวาน']],
  },
]

// Barcode warehouse: tag → put-away → pick → count (re-creation, fake data)
export const wmsSkus = [
  { sku: 'SKU-DEMO-5101', name: 'น้ำดื่ม 600 มล. (แพ็ค 12)', unit: 'แพ็ค' },
  { sku: 'SKU-DEMO-5214', name: 'กระดาษ A4 80 แกรม', unit: 'รีม' },
  { sku: 'SKU-DEMO-5330', name: 'ถุงมือยาง ไซส์ M', unit: 'กล่อง' },
]

export const wmsLocations = ['A-01-1', 'A-01-2', 'A-02-1', 'B-01-1', 'B-02-3']

export const wmsSeed = [
  { tag: 'TG-DEMO-0001', sku: 'SKU-DEMO-5101', lot: 'L2611-01', qty: 60, loc: 'A-01-1', status: 'stock' },
  { tag: 'TG-DEMO-0002', sku: 'SKU-DEMO-5101', lot: 'L2611-02', qty: 60, loc: 'A-01-2', status: 'stock' },
  { tag: 'TG-DEMO-0003', sku: 'SKU-DEMO-5214', lot: 'L2611-01', qty: 40, loc: 'B-01-1', status: 'stock' },
  { tag: 'TG-DEMO-0004', sku: 'SKU-DEMO-5330', lot: 'L2611-03', qty: 25, loc: null, status: 'receive' },
]

// Store requisition: draft → pending → approved → packing → issued (re-creation, fake data)
export const storeItems = [
  { code: 'SKU-DEMO-7001', name: 'ถุงมือผ้า', unit: 'คู่', stock: 120 },
  { code: 'SKU-DEMO-7002', name: 'เทปพันสายไฟ', unit: 'ม้วน', stock: 40 },
  { code: 'SKU-DEMO-7003', name: 'น้ำมันหล่อลื่น 1 ลิตร', unit: 'ขวด', stock: 18 },
  { code: 'SKU-DEMO-7004', name: 'ใบตัดเหล็ก 4 นิ้ว', unit: 'ใบ', stock: 60 },
]

export const storeSeed = [
  { no: 'SR-DEMO-0417', dept: 'ซ่อมบำรุง', lines: [['SKU-DEMO-7003', 2], ['SKU-DEMO-7002', 3]], status: 'approved' },
  { no: 'SR-DEMO-0416', dept: 'ควบคุมคุณภาพ', lines: [['SKU-DEMO-7001', 10]], status: 'pending' },
  { no: 'SR-DEMO-0412', dept: 'คลังสินค้า', lines: [['SKU-DEMO-7004', 5]], status: 'issued', erp: 'IS-DEMO-0880' },
]

// Leave & OT with balances and manager approval (re-creation, fake data)
export const leaveTypes = [
  { id: 'vac', name: 'ลาพักร้อน', right: 6 },
  { id: 'per', name: 'ลากิจ', right: 3 },
  { id: 'sick', name: 'ลาป่วย', right: 30 },
]

export const leaveSeed = [
  { no: 'LV-DEMO-0233', who: 'พนักงาน A (ฝ่ายผลิต)', type: 'ot', amount: 3, date: 'วันนี้ 17:00–20:00', status: 'pending' },
  { no: 'LV-DEMO-0232', who: 'คุณ (ฝ่ายบัญชี)', type: 'vac', amount: 1, date: '12 ธ.ค.', status: 'approved' },
  { no: 'LV-DEMO-0231', who: 'พนักงาน B (คลังสินค้า)', type: 'per', amount: 1, date: '5 ธ.ค.', status: 'pending' },
]

// PR creation: catalog → cart → supplier quotes → approval chain (re-creation, fake data)
export const prCatalog = [
  { code: 'SKU-DEMO-1042', name: 'ถุงมือผ้าเคลือบยาง', unit: 'คู่', price: 35 },
  { code: 'SKU-DEMO-2210', name: 'เบรกเกอร์ 3P 32A', unit: 'ตัว', price: 1450 },
  { code: 'SKU-DEMO-3120', name: 'ลูกปืน 6205-2RS', unit: 'ตลับ', price: 180 },
  { code: 'SKU-DEMO-4012', name: 'ฟิล์มยืดพันพาเลท', unit: 'ม้วน', price: 260 },
  { code: 'SKU-DEMO-2402', name: 'หลอด LED High Bay 150W', unit: 'ดวง', price: 2100 },
]

// factor × catalog price = quoted unit price
export const prSuppliers = [
  { name: 'ร้านวัสดุตัวอย่าง จำกัด', factor: 1.0, lead: 3, credit: '30 วัน' },
  { name: 'บจก. อุปกรณ์ไฟฟ้าสมมติ', factor: 0.94, lead: 7, credit: 'เงินสด' },
  { name: 'หจก. อะไหล่ตัวอย่าง', factor: 1.06, lead: 1, credit: '45 วัน' },
]

// Approval levels; the last one only applies above the limit
export const prApprovers = ['หัวหน้าแผนก', 'ผู้จัดการจัดซื้อ', 'ผู้บริหาร']
export const prExecLimit = 10000

// Installation projects: contract → materials → delivery → site confirm → close (re-creation, fake data)
export const installSteps = ['ยืนยันรายการวัสดุ', 'ออกใบส่งของ (DN)', 'ทีมติดตั้งยืนยันหน้างาน', 'ปิดงาน']
export const installMaterials = ['วัสดุหลักตามแบบ', 'โครงเหล็ก', 'อุปกรณ์ยึด', 'วัสดุงานเก็บรายละเอียด']
export const installSeed = [
  { code: 'PJ-DEMO-201', customer: 'บจก. ก่อสร้างตัวอย่าง', site: 'อาคารสำนักงาน (ตัวอย่าง) ชั้น 3', step: 2, dn: 'DN-DEMO-0518', fast: [] },
  { code: 'PJ-DEMO-200', customer: 'หจก. รับเหมาสมมติ', site: 'บ้านพักอาศัย (ตัวอย่าง)', step: 4, dn: 'DN-DEMO-0511', fast: ['อุปกรณ์ยึด'] },
  { code: 'PJ-DEMO-199', customer: 'บจก. ก่อสร้างตัวอย่าง', site: 'โกดังสินค้า (ตัวอย่าง)', step: 0, dn: null, fast: [] },
]

// Export: Proforma → Commercial invoice + packing list (re-creation, fake data)
export const exportCustomers = [
  { name: 'Demo Trading Co., Ltd.', country: 'Vietnam', port: 'Ho Chi Minh' },
  { name: 'Sample Import LLC', country: 'Cambodia', port: 'Sihanoukville' },
  { name: 'Example Building Supply', country: 'Myanmar', port: 'Yangon' },
]
export const exportSkus = [
  { code: 'EX-DEMO-101', name: 'Storage shelf, 4 tiers (set)', price: 48, kg: 22 },
  { code: 'EX-DEMO-102', name: 'Plastic pallet 110×110 cm', price: 41, kg: 18 },
  { code: 'EX-DEMO-103', name: 'Packing tape (carton of 36 rolls)', price: 12, kg: 9 },
]
export const exportTerms = [
  { id: 'tt30', label: 'T/T 30% deposit, 70% before shipment', deposit: 0.3 },
  { id: 'tt100', label: 'T/T 100% before shipment', deposit: 1 },
  { id: 'lc', label: 'L/C at sight', deposit: 0 },
]
