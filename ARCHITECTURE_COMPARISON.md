# Architecture Comparison

## Layered Architecture (Before)

### Pros:
- [Simplicity (ความเรียบง่าย): พัฒนาและเริ่มต้นโครงการได้ง่าย เพราะทุกอย่างรวมอยู่ในโปรเจกต์เดียว ไม่ต้องจัดการเรื่อง Network Communication ระหว่างส่วนงาน

Performance (ประสิทธิภาพภายใน): การเรียกใช้งานระหว่าง Layer (เช่น Controller เรียก Service) เป็นการเรียกผ่าน Function call ภายใน Memory เดียวกัน ทำให้ไม่มี Network Latency

Data Integrity: การจัดการ Transaction ของฐานข้อมูลทำได้ง่ายกว่า เพราะทำงานอยู่บน Connection เดียวกัน]

### Cons:
- [Tight Coupling (ยึดติดกันแน่น): Frontend และ Backend ผูกติดกัน หากต้องการเปลี่ยนเทคโนโลยีฝั่ง Frontend (เช่นเปลี่ยนจาก EJS เป็น React) อาจกระทบกับ Backend หรือต้องรื้อระบบใหม่

Scalability Limitations (ข้อจำกัดการขยายตัว): ไม่สามารถขยาย (Scale) แยกส่วนได้ หาก Backend ทำงานหนัก ต้องเพิ่ม Server ทั้งตัว ไม่สามารถเพิ่มเฉพาะส่วน Backend ได้

Limited Reusability: Logic ฝั่ง Backend ถูกเขียนผูกกับ Web View ทำให้ไม่สามารถนำ Logic ไปใช้กับ Mobile Application หรือ 3rd Party อื่นๆ ได้ทันที]

## Client-Server Architecture (After)

### Pros:
- [Separation of Concerns (การแยกหน้าที่ชัดเจน): ทีม Frontend และ Backend สามารถทำงานขนานกันได้ โดยตกลงกันแค่เรื่อง API Contract เท่านั้น

Multi-Platform Support (รองรับหลายแพลตฟอร์ม): Backend ชุดเดิมสามารถให้บริการได้ทั้ง Web, Mobile App (iOS/Android) หรือ IoT Devices โดยไม่ต้องเขียน Code ใหม่

Independent Scalability (ขยายตัวอิสระ): หากมีผู้ใช้งานเยอะ สามารถขยายเฉพาะ Server (Backend) หรือนำ Frontend ไปฝากไว้บน CDN เพื่อลดภาระเครื่อง Server ได้

Technology Independence: Frontend และ Backend ไม่จำเป็นต้องใช้ภาษาเดียวกัน (เช่น Backend เป็น Node.js แต่ Frontend เป็น Vue, React หรือ Flutter ได้อิสระ)]

### Cons:
- [รIncreased Complexity (ความซับซ้อนเพิ่มขึ้น): ต้องจัดการเรื่องการสื่อสารผ่านเครือข่าย การจัดการ Error (Network Failures) และความซับซ้อนในการ Deploy ที่เพิ่มขึ้นเป็น 2 ระบบ

Network Latency: การรับส่งข้อมูลต้องผ่าน HTTP Request/Response ซึ่งช้ากว่าการเรียก Function ภายใน Memory เล็กน้อย

Security Concerns: ต้องระวังเรื่องความปลอดภัยมากขึ้น เช่น การจัดการ CORS (Cross-Origin Resource Sharing) และการยืนยันตัวตนผ่าน Token (Stateless)]

## Changes Made

### 1. Separation
- แยก Frontend และ Backend เป็น 2 โปรเจกต์

### 2. Communication
- ใช้ REST API (HTTP/JSON)

### 3. CORS
- เพิ่ม CORS middleware เพื่อให้ Client-Server คุยกันได้

### 4. API Response Format
- มาตรฐาน: { success, data, timestamp }