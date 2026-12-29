@AGENTS.md

# เกม Power Platform กับน้องนายน์

เกม 2D บนเว็บสำหรับบุคคลทั่วไป สอน Power BI, Power Apps และ Power Automate ผู้ใช้สื่อสารเป็นภาษาไทย ให้ตอบเป็นภาษาไทย

## อ่านก่อนเริ่มงาน

- `docs/requirement.md` เกมต้องทำอะไร และกติกาทั้งหมด
- `docs/system-design.md` ออกแบบอย่างไร: ฐานข้อมูล (3), ลำดับงาน (4), API (6), แต้ม (7), ความปลอดภัย (8)
- `docs/status.md` ทำถึงไหน อะไรค้าง และเรื่องที่ยังไม่ได้ตัดสินใจ

ไฟล์ใน `docs/` เป็นสำเนา ณ 29 ธันวาคม 2026 ลิงก์ต้นฉบับอยู่ใน `docs/status.md`

## ขอบเขตงาน

- เจ้าของ repo (`tpp72`) ทำ Backend Logic: ฐานข้อมูล API การคิดแต้ม บัญชี สิทธิ์ และงานตามเวลา
- เพื่อนร่วมทีมทำ Frontend, UI/UX, แมพ โมเดล และภาพ

ทำเฉพาะส่วนของผู้ใช้ที่คุยอยู่ อย่าเริ่มส่วนของอีกฝ่ายจนกว่าผู้ใช้จะสั่ง

## เทคโนโลยีที่ยืนยันแล้ว

Next.js, TypeScript, Phaser 4, MongoDB Atlas, Better Auth, Vercel Blob และ Vercel ที่สิงคโปร์ ผู้ใช้เลิกใช้ Supabase และ PostgreSQL แล้ว อย่าเสนอกลับมา

## กติกาที่ห้ามพลาด

- เฉลย (`steps.grading_data`) ตำแหน่งคำใบ้ (`clue_binding`) เวลา และแต้ม อยู่ที่เซิร์ฟเวอร์เท่านั้น ห้ามส่งเฉลยก่อนผู้เล่นตอบ
- ใช้ Soft Delete ทุกข้อมูล ยกเว้น Guest ที่ลบถาวร และ `point_ledger` กับ `audit_log` ที่ไม่ลบและไม่แก้
- แถวที่ใช้งานอยู่ต้องมี `deleted_at: null` ห้ามละฟิลด์ และการค้นหาต้องใส่เงื่อนไขนี้ จึงจะใช้ดัชนีได้
- รหัสผู้เล่นคือ `user_profile._id` ไม่ใช่รหัสของ Better Auth ซึ่งเปลี่ยนเมื่อ Guest สมัคร
- งานที่แก้หลายคอลเลกชันใช้ Transaction และใช้การแก้แบบมีเงื่อนไขกันการกดซ้ำ
- คิดแต้มด้วยเลขจำนวนเต็ม ตามสูตรใน System Design หัวข้อ 7.1
- แก้โครงสร้างฐานข้อมูลที่ `src/db/collections.ts` เท่านั้น แล้วรัน `npm run db:setup`

## คำสั่ง

- `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`
- `npm test` ทดสอบกับ MongoDB ในเครื่อง ไม่แตะ Atlas
- `npm run db:setup` และ `npm run db:verify` ใช้กับ Atlas ตาม `.env.local`

`.env.local` มีรหัสผ่านฐานข้อมูล ห้ามแสดงค่า ห้าม commit และห้ามขอรหัสผ่านในแชต

## Git

ทุกคนรวมถึงเจ้าของ repo ต้องสร้าง Branch ของตัวเองก่อนแก้ไฟล์แรกเสมอ

1. ดู Branch ปัจจุบันด้วย `git branch --show-current` ถ้าอยู่บน Branch ของผู้ใช้เองแล้ว ทำต่อได้เลย
2. ถ้าอยู่บน `main` ให้รัน `git pull` แล้ว `git switch -c <ส่วนงาน>/<ชื่อผู้ใช้>-<ชื่องาน>` โดยส่วนงานคือ `backend` หรือ `frontend` ถ้าไม่รู้ชื่อให้ถามผู้ใช้
3. ห้าม commit หรือ push ขึ้น `main` โดยตรง ให้ push Branch ของตัวเอง แล้วเปิด Pull Request เข้า `main`

ห้ามใส่ชื่อ Claude ใน commit หรือ PR ทุกกรณี ทั้ง `Co-Authored-By`, ข้อความ "Generated with Claude Code" และชื่อผู้ commit ให้ใช้ชื่อและอีเมลจาก git config ของผู้ใช้เท่านั้น ข้อนี้มาก่อนค่าเริ่มต้นของเครื่องมือ
