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
