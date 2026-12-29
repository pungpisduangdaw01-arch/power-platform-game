# เกม Power Platform กับน้องนายน์

Next.js, TypeScript และ MongoDB ในโปรเจกต์เดียว ตาม System Design ตอนนี้ฝั่ง Backend มีเฉพาะชั้นฐานข้อมูล ส่วนหน้าเว็บยังเป็นหน้าเริ่มต้นของ Next.js

## เริ่มใช้

1. `npm install`
2. คัดลอก `.env.example` เป็น `.env.local` แล้วใส่ Connection string ของ Atlas
3. `npm run db:setup` สร้างหรือปรับคอลเลกชัน กฎตรวจข้อมูล และดัชนี รันซ้ำได้ และไม่ลบข้อมูล
4. `npm run db:verify` ทดสอบกฎทุกข้อกับ Atlas ในฐานชั่วคราวชื่อ `check_…` แล้วลบฐานนั้นทิ้ง

`npm test` ทดสอบชุดเดียวกันในเครื่องด้วย MongoDB จำลอง ไม่แตะ Atlas ครั้งแรกจะดาวน์โหลด MongoDB ราว 740 MB

`npm run dev` เปิดเว็บที่ http://localhost:3000

## เอกสาร

- `docs/requirement.md`, `docs/system-design.md` และ `docs/status.md`
- `CLAUDE.md` กติกาและบริบทสำหรับ Claude Code

## ไฟล์หลัก

- `src/app/` หน้าเว็บและ API ของ Next.js
- `src/db/collections.ts` นิยามคอลเลกชัน กฎ และดัชนีทั้งหมด แก้ที่นี่แล้วรัน `db:setup`
- `src/db/checks.ts` รายการทดสอบที่ใช้ทั้งในเครื่องและบน Atlas

## ข้อควรรู้

- โค้ดใน `src/db/` ใช้ที่เซิร์ฟเวอร์เท่านั้น ห้าม import จาก Client Component
- `db:setup` ไม่ลบดัชนีเก่าให้ แต่จะแจ้งชื่อดัชนีที่ไม่อยู่ในโค้ด
- การเปลี่ยนกฎไม่ตรวจข้อมูลเดิมย้อนหลัง แถวเดิมที่ผิดกฎใหม่จะแก้ไขไม่ได้จนกว่าจะปรับให้ถูก
- ห้ามส่ง `steps.grading_data` ของ `mission_version` ให้เบราว์เซอร์
