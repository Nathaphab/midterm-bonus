// frontend/js/api.js
class StudentAPI {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }
    
    // TODO: Implement API methods
    
    async getAllStudents(major = null, status = null) {
        // 1. สร้าง URL (เพิ่ม query params ถ้ามี)
        // 2. Fetch API
        // 3. Handle response
        // 4. Return data
    }
    
    async getStudentById(id) {
        // ให้นักศึกษาเขียนเอง
    }
    
    async createStudent(studentData) {
        // ให้นักศึกษาเขียนเอง
        // Method: POST
        // Headers: Content-Type: application/json
        // Body: JSON.stringify(studentData)
    }
    
    async updateStudent(id, studentData) {
        // ให้นักศึกษาเขียนเอง
        // Method: PUT
    }
    
    async updateGPA(id, gpa) {
        // ให้นักศึกษาเขียนเอง
        // Method: PATCH
        // Endpoint: /api/students/:id/gpa
        // Body: { gpa: ... }
    }
    
    async updateStatus(id, status) {
        // ให้นักศึกษาเขียนเอง
        // Method: PATCH
        // Endpoint: /api/students/:id/status
        // Body: { status: ... }
    }
    
    async deleteStudent(id) {
        // ให้นักศึกษาเขียนเอง
        // Method: DELETE
    }
    
}
async function handleGPAFormSubmit(event) {
    event.preventDefault();
    const id = document.getElementById('gpa-student-id').value;
    const gpa = document.getElementById('gpa').value;

    try {
        await api.updateGPA(id, gpa);
        alert('GPA Updated!');
        hideAllModals();
        await loadStudents();
    } catch (error) {
        alert(error.message);
    }
}
// Export for use in other files
const api = new StudentAPI('http://localhost:3000/api');