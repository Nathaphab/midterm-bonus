const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

// -------------------------------------------------------------------------
// 🟢 ส่วนสำคัญที่สุด: เปิดประตูให้ Frontend เข้ามาได้ (CORS Fix)
// -------------------------------------------------------------------------
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*"); // ให้เข้าได้ทุกเว็บ
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS"); // ให้ทำได้ทุกอย่าง
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    
    // ถ้า Browser ส่งมาถามก่อน (Preflight) ให้ตอบ OK ทันที
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});
// -------------------------------------------------------------------------

app.use(bodyParser.json());

// เชื่อมต่อ Database
const db = new sqlite3.Database('./students.db', (err) => {
    if (err) console.error(err.message);
    else console.log('Connected to SQLite database');
});

// สร้างตาราง (ถ้ายังไม่มี)
db.run(`CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_code TEXT,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    major TEXT,
    gpa REAL DEFAULT 0.00,
    status TEXT DEFAULT 'active'
)`);

// -------------------------------------------------------------------------
// 🟢 API Routes (ต้องมีคำว่า /api นำหน้า ตามที่ Frontend เรียกหา)
// -------------------------------------------------------------------------

// 1. ดึงรายชื่อทั้งหมด (GET) - ลิ้งค์แรกที่คุณเปิดได้
app.get('/api/students', (req, res) => {
    db.all("SELECT * FROM students ORDER BY id DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// 2. เพิ่มนักศึกษา (POST) - ปุ่ม Save ใช้ตัวนี้
// backend/server.js

// 2. เพิ่มนักศึกษา (POST) - แก้ให้รับ GPA และ Status ด้วย
app.post('/api/students', (req, res) => {
    // รับค่า gpa และ status เพิ่มมาจากหน้าเว็บ
    const { student_code, first_name, last_name, email, major, gpa, status } = req.body;
    
    // SQL เพิ่มคอลัมน์ gpa และ status ลงไป
    const sql = `INSERT INTO students (student_code, first_name, last_name, email, major, gpa, status) VALUES (?, ?, ?, ?, ?, ?, ?)`;
    
    // ตั้งค่า Default: ถ้าไม่กรอกมา ให้ gpa=0, status='active'
    const val_gpa = gpa || 0.00;
    const val_status = status || 'active';

    db.run(sql, [student_code, first_name, last_name, email, major, val_gpa, val_status], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, message: "Student created successfully" });
    });
});

// 3. ลบนักศึกษา (DELETE)
app.delete('/api/students/:id', (req, res) => {
    db.run("DELETE FROM students WHERE id = ?", req.params.id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Deleted successfully" });
    });
});
// backend/server.js

// ... (ต่อจาก app.delete ตัวเก่า) ...

// 👇 4. แก้ไขข้อมูลนักศึกษา (PUT) - เพิ่มส่วนนี้เข้าไป
app.put('/api/students/:id', (req, res) => {
    const { gpa, status } = req.body;
    // อัปเดตเฉพาะ GPA หรือ Status ตามที่ส่งมา
    const sql = `UPDATE students SET gpa = COALESCE(?, gpa), status = COALESCE(?, status) WHERE id = ?`;
    
    db.run(sql, [gpa, status, req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Updated successfully", changes: this.changes });
    });
});
// เริ่มต้น Server
app.listen(port, () => {
    console.log(`Student Management System running on http://localhost:${port}`);
});