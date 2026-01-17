// frontend/js/studentList.js
function renderStudentList(students) {
    const container = document.getElementById('student-list');
    if (!container) return;

    if (!students || students.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#666; margin-top:20px;">No students found</p>';
        return;
    }
    
    // เรียงการ์ดสวยๆ
    const html = students.map(student => `
        <div class="student-card">
            <div class="student-header">
                <h3>${student.first_name} ${student.last_name}</h3>
                <span class="student-code">${student.student_code}</span>
            </div>
            <div class="student-info">
                <p><strong>Email:</strong> ${student.email}</p>
                <p><strong>Major:</strong> ${student.major}</p>
                <p><strong>GPA:</strong> 0.00</p>
                <p><strong>Status:</strong> <span class="status active">Active</span></p>
            </div>
        </div>
    `).join('');
    
    container.innerHTML = html;
}