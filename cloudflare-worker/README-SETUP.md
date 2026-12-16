# CI-3D TOOLS — Cloudflare Worker Team Proxy Setup

ตัวกลาง Cloudflare Worker (`gemini-proxy.js`) ทำหน้าที่ 2 อย่างร่วมกันอย่างปลอดภัยบนเซิร์ฟเวอร์ Cloudflare:
1. **Gemini AI Proxy:** เก็บ `GEMINI_API_KEY` เป็น Secret เพื่อให้ผู้ใช้ทุกคนใช้งานแชตและช่องค้นหา AI ได้ทันทีโดยไม่ต้องกรอก API Key
2. **Admin Team Publish Proxy:** เก็บ `GITHUB_TOKEN` เป็น Secret เพื่อให้ Admin ทุกคนเข้าสู่ระบบด้วยรหัสผ่าน Admin แล้วแก้ไข ดึงข้อมูลล่าสุด ย้อนกลับ 1 เวอร์ชัน และกด **Publish** ได้ทันทีโดยไม่ต้องกรอก GitHub Token เองในแต่ละเครื่อง

## Secrets ที่ต้องตั้งค่าบน Cloudflare Worker (`Settings → Variables and secrets`)

| ชื่อตัวแปร (Variable name) | ประเภท (Type) | ค่าที่ใส่ (Value) | หน้าที่ |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | **Secret** | คีย์ Gemini API (`AIza...`) | เปิดใช้งาน Gemini Flash ให้ผู้ใช้ทุกคน |
| `GITHUB_TOKEN` | **Secret** | GitHub Fine-grained PAT (สิทธิ์เฉพาะคลัง `ci-3dteam/CI-Site-tool`, `Contents: Read and write`) | เปิดใช้งาน Team Publish ให้ Admin ทุกคนโดยไม่ต้องใส่ Key |

### วิธีสร้าง `GITHUB_TOKEN` แบบปลอดภัย (1 ครั้ง)
1. เข้า [GitHub Fine-grained Personal Access Tokens](https://github.com/settings/personal-access-tokens/new)
2. ตั้งชื่อเช่น `CI3D-Team-Publish-Worker` และเลือกอายุการใช้งานที่ต้องการ
3. เลือก **Only select repositories** → `ci-3dteam/CI-Site-tool`
4. ใน **Repository permissions** เปิด **Contents** = `Read and write`
5. กด **Generate token** แล้วนำค่าไปวางในช่อง **Value** ของ Secret `GITHUB_TOKEN` บน Cloudflare Worker → กด **Deploy**

## ความปลอดภัยของระบบ Team Publish
- อนุญาตเฉพาะ Origin ของเว็บ CI-3D (`https://ci-3dteam.github.io`, `http://localhost:8765`, `http://127.0.0.1:8765`)
- ต้องยืนยันรหัสผ่าน Admin ก่อนออกเซสชันแบบลงลายเซ็น HMAC-SHA256 (อายุ 12 ชั่วโมง)
- จำกัดสิทธิ์แก้ไขได้เฉพาะ 4 ไฟล์ข้อมูลเท่านั้น (`cms-overrides.js`, `api/knowledge.json`, `api/ci3d-knowledge-base.md`, `api/ci3d-knowledge-base.txt`)
- ตรวจสอบข้อมูลซ้ำซ้อน (Conflict Check) และใช้ Fast-forward commit เท่านั้น (`force: false`)