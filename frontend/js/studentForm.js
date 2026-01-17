// frontend/js/components/studentForm.js

// ฟังก์ชันเปิดหน้าต่างเพิ่ม/แก้ไขนักศึกษา
function showStudentForm(student = null) {
    const modal = document.getElementById('student-modal');
    const form = document.getElementById('student-form');
    const title = document.getElementById('student-form-title');
    const studentIdInput = document.getElementById('student-id');

    // ล้างค่าเก่าในฟอร์มออกก่อน
    form.reset();

    if (student) {
        // กรณีแก้ไข (Edit Mode)
        title.innerText = 'Edit Student';
        studentIdInput.value = student.id;
        document.getElementById('student-code').value = student.student_code;
        document.getElementById('first-name').value = student.first_name;
        document.getElementById('last-name').value = student.last_name;
        document.getElementById('email').value = student.email;
        document.getElementById('major').value = student.major;
    } else {
        // กรณีเพิ่มใหม่ (Add Mode)
        title.innerText = 'Add Student';
        studentIdInput.value = ''; // เคลียร์ ID เพื่อบอกว่าเป็นคนใหม่
    }

    // สั่งให้แสดง Modal
    modal.style.display = 'block';
}

// ฟังก์ชันเปิดหน้าต่างแก้ GPA
function showGPAModal(studentId, currentGPA) {
    const modal = document.getElementById('gpa-modal');
    document.getElementById('gpa-student-id').value = studentId;
    document.getElementById('gpa').value = currentGPA;
    modal.style.display = 'block';
}

// ฟังก์ชันเปิดหน้าต่างแก้สถานะ
function showStatusModal(studentId, currentStatus) {
    const modal = document.getElementById('status-modal');
    document.getElementById('status-student-id').value = studentId;
    document.getElementById('status').value = currentStatus;
    modal.style.display = 'block';
}

// ฟังก์ชันปิดหน้าต่างทั้งหมด (ใช้ร่วมกัน)
function hideAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

// เพิ่มลูกเล่น: คลิกพื้นที่ว่างๆ นอกกรอบเพื่อปิดหน้าต่างได้
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        hideAllModals();
    }
}