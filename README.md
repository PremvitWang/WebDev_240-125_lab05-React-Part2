# Lab P05 React II

ร้านขายอุปกรณ์คอมพิวเตอร์ PremTech Shop ต่อจาก Lab P04 เว็บแอปมี 3 หน้า ดึงข้อมูลสินค้าจาก Backend ของ Lab P03 และจำค่าที่ผู้ใช้เลือกไว้ใน localStorage กับ sessionStorage

เครื่องมือที่ใช้: React + TypeScript (Vite), Tailwind CSS, react-router-dom, axios

## สิ่งที่ต้องมีก่อนรัน

- Node.js และ npm
- Docker Desktop
- Backend จาก Lab P03 (`lab03-rest-api`) ที่เพิ่ม `app.enableCors()` ใน `src/main.ts` แล้ว

## พอร์ตที่ใช้

| ส่วน | พอร์ต |
|---|---|
| Frontend (โปรเจกต์นี้) | 5173 |
| Backend (lab03-rest-api) | **4000** |
| PostgreSQL ใน Docker | 5433 |

Backend ใช้พอร์ต 4000 แทน 3000 เพราะตอนทำแลป เครื่องที่ใช้ทำแลปเปิด Backend ที่พอร์ต 3000 ไม่ได้ (Windows จองช่วงพอร์ตแถว 3000 ไว้ในตอนนั้น ตรวจดูได้ด้วยคำสั่ง `netsh interface ipv4 show excludedportrange protocol=tcp`)

ถ้าจะใช้พอร์ตอื่น ต้องแก้ 2 ที่ให้ตรงกัน

1. Backend: ตั้งตัวแปร `PORT` ก่อนรัน เช่น `$env:PORT = "3000"; npm run start:dev`
2. Frontend: แก้ `API_URL` ในไฟล์ `src/api.ts`

## วิธีรัน

เปิด Backend ก่อน

```powershell
cd lab03-rest-api
docker compose up -d
npm run start:dev
```

จากนั้นเปิด Frontend อีก terminal หนึ่ง

```powershell
cd lab05-react-ii
npm install
npm run dev
```

เปิดเว็บที่ http://localhost:5173

ถ้ายังไม่มีข้อมูลในฐานข้อมูล ให้สร้างหมวดหมู่ก่อนด้วย `POST http://localhost:4000/categories` แล้วจึงเพิ่มสินค้าจากหน้า `/manage`

## หน้าในเว็บ

| เส้นทาง | หน้า |
|---|---|
| `/` | หน้าแรก แสดงสินค้าทั้งหมด ค้นหาชื่อสินค้า กรองหมวดหมู่ และกดถูกใจได้ |
| `/products/:id` | รายละเอียดสินค้าชิ้นเดียว อ่านรหัสจาก URL ด้วย `useParams` |
| `/manage` | ฟอร์มเพิ่มสินค้าใหม่ บันทึกแล้วกลับหน้าแรกอัตโนมัติ |

## ข้อมูลที่เก็บในเบราว์เซอร์

| ข้อมูล | เก็บที่ | เหตุผล |
|---|---|---|
| คำค้นหาและหมวดหมู่ที่เลือก | sessionStorage | รีเฟรชแล้วยังอยู่ แต่ปิดแท็บแล้วเริ่มใหม่ |
| ข้อมูลที่พิมพ์ค้างในฟอร์มเพิ่มสินค้า | sessionStorage | รีเฟรชแล้วไม่หาย และล้างทิ้งทันทีที่บันทึกสำเร็จ |
| รายการสินค้าที่ถูกใจ | localStorage | ปิดเบราว์เซอร์แล้วเปิดใหม่ก็ยังอยู่ |
