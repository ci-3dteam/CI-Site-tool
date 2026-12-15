# ตั้งค่า Team Proxy (Cloudflare Worker) ให้ทุกคนใช้ Gemini ได้โดยไม่ต้องใส่ API Key

เว็บไซต์ CI-3D TOOLS โฮสต์บน GitHub Pages (สาธารณะ) จึงไม่สามารถฝัง Gemini API Key ลงในไฟล์เว็บโดยตรงได้ เพราะ Google จะตรวจพบและยกเลิกคีย์ทันที การใช้ **Cloudflare Worker (ฟรี 100,000 คำขอ/วัน)** จะช่วยเก็บคีย์ไว้ฝั่งเซิร์ฟเวอร์อย่างปลอดภัย และอนุญาตเฉพาะเว็บ `https://ci-3dteam.github.io` เรียกใช้งาน

## ขั้นตอนตั้งค่าครั้งเดียว (ประมาณ 3 นาที)

1. เข้า [Cloudflare Workers](https://dash.cloudflare.com/) (สมัครฟรีด้วย Google/Email ได้เลย)
2. ไปที่เมนู **Compute (Workers) → Workers & Pages → Create → Start with Hello World!**
3. ตั้งชื่อ Worker เช่น `ci3d-gemini-proxy` แล้วกด **Deploy**
4. กด **Edit code** → ลบโค้ดเดิมทั้งหมด → คัดลอกโค้ดทั้งหมดจากไฟล์ `gemini-proxy.js` มาวาง → กด **Deploy**
5. กลับไปที่หน้า Worker → แท็บ **Settings → Variables and Secrets → Add**
   - Type: เลือก **Secret** (เข้ารหัสซ่อนค่า)
   - Variable name: `GEMINI_API_KEY`
   - Value: วาง **Gemini API Key** (`AIza...`) ของคุณ → กด **Deploy / Save**
6. คัดลอก URL ของ Worker (เช่น `https://ci3d-gemini-proxy.<ชื่อบัญชี>.workers.dev`)
7. เปิดหน้า **Admin เว็บออนไลน์** (`https://ci-3dteam.github.io/CI-Site-tool/admin.html#gemini-api`)
   - **โมเดลเริ่มต้น:** เลือก `Gemini Flash` (หากต้องการให้ทุกคนเปิดมาเจอ Gemini ทันที)
   - แท็บ **Gemini** → ช่อง **Team Proxy URL:** วาง URL ของ Worker (ไม่ต้องกรอกช่อง Gemini API Key)
   - กด **ทดสอบเชื่อมต่อ** ให้ขึ้น `✓ เชื่อมต่อ Proxy สำเร็จ`
   - กด **บันทึก** → แล้วกด **Publish** ขึ้น GitHub

หลัง Publish เสร็จ ผู้ใช้ทุกคนที่เปิดเว็บ CI-3D TOOLS จากเครื่องไหนหรือเบราว์เซอร์ไหนก็ใช้งาน Gemini Flash ได้ทันทีโดยไม่ต้องกรอก API Key ค่ะ