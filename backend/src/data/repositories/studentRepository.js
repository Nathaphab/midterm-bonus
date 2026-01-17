// backend/src/data/repositories/studentRepository.js
const db = require('../database/connection');

class StudentRepository {
    async getAllStudents(major, status) {
        return new Promise((resolve, reject) => { // ต้องมีบรรทัดนี้
            let sql = 'SELECT * FROM students';
            let params = [];
            let conditions = [];

            if (major) { conditions.push('major = ?'); params.push(major); }
            if (status) { conditions.push('status = ?'); params.push(status); }
            if (conditions.length > 0) { sql += ' WHERE ' + conditions.join(' AND '); }

            db.all(sql, params, (err, rows) => {
                if (err) reject(err);
                else resolve(rows); // ต้องมี resolve เพื่อส่งข้อมูลกลับ
            });
        });
    }
    // ... (copy ฟังก์ชันอื่นๆ จากคำตอบก่อนหน้ามาด้วยนะครับ)
}
module.exports = new StudentRepository();