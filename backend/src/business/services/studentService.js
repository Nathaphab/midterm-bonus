// backend/src/business/services/studentService.js
const studentRepository = require('../../data/repositories/studentRepository');

class StudentService {
    async getAllStudents(major, status) {
        // 1. ไปดึงข้อมูลนักศึกษามา (ตอนนี้ได้ [])
        const rows = await studentRepository.getAllStudents(major, status);

        // 2. คำนวณสถิติ (Statistics) ให้เหมือนระบบเก่า
        const statistics = {
            active: rows.filter(s => s.status === 'active').length,
            graduated: rows.filter(s => s.status === 'graduated').length,
            suspended: rows.filter(s => s.status === 'suspended').length,
            total: rows.length,
            avgGPA: rows.length > 0 
                ? parseFloat((rows.reduce((sum, s) => sum + s.gpa, 0) / rows.length).toFixed(2))
                : 0.00
        };

        // 3. ส่งกลับไปทั้ง "รายชื่อ" และ "สถิติ"
        return {
            students: rows,
            statistics: statistics
        };
    }

    // ฟังก์ชันอื่นๆ คงเดิม (เรียก Repository ตรงๆ)
    async createStudent(studentData) {
        return await studentRepository.createStudent(studentData);
    }

    async updateGPA(id, gpa) {
        return await studentRepository.updateGPA(id, gpa);
    }

    async updateStatus(id, status) {
        return await studentRepository.updateStatus(id, status);
    }

    async deleteStudent(id) {
        return await studentRepository.deleteStudent(id);
    }
}

module.exports = new StudentService();