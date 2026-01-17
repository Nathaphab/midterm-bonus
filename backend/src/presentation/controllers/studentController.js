// backend/src/presentation/controllers/studentController.js
const studentService = require('../../business/services/studentService');

class StudentController {
    
    async getAllStudents(req, res, next) {
        try {
            const { major, status } = req.query;
            const result = await studentService.getAllStudents(major, status);
            
            // 🆕 เพิ่ม metadata
            res.json({
                success: true,
                data: result,
                timestamp: new Date().toISOString()
            });
        } catch (error) {
            next(error);
        }
    }

    // TODO: อัปเดต methods อื่นๆ ให้เป็นรูปแบบเดียวกัน
    // { success: true, data: {...}, timestamp: ... }
}

module.exports = new StudentController();