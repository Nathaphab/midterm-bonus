function setupEventListeners() {
    console.log("Setting up listeners..."); // เพิ่ม log เพื่อเช็ค

    // Filter Events
    const majorFilter = document.getElementById('major-filter');
    if(majorFilter) majorFilter.addEventListener('change', (e) => {
        currentMajorFilter = e.target.value || null;
        loadStudents();
    });
    
    const statusFilter = document.getElementById('status-filter');
    if(statusFilter) statusFilter.addEventListener('change', (e) => {
        currentStatusFilter = e.target.value || null;
        loadStudents();
    });
    
    // Button Events
    const addBtn = document.getElementById('add-student-btn');
    if(addBtn) addBtn.addEventListener('click', showStudentForm); // ใช้แบบย่อ
    
    // Form Submit Events (แก้ตรงนี้ให้จับ id ได้แม่นขึ้น)
    const studentForm = document.getElementById('student-form');
    if (studentForm) {
        // ล้าง listener เก่าก่อน (เผื่อซ้ำ)
        const newForm = studentForm.cloneNode(true);
        studentForm.parentNode.replaceChild(newForm, studentForm);
        newForm.addEventListener('submit', handleStudentFormSubmit);
        console.log("✅ Student Form listener attached");
    } else {
        console.error("❌ Student Form not found!");
    }
    
    // ... (ส่วน gpa-form และ status-form ก็ทำเหมือนกันถ้าจำเป็น) ...
    const gpaForm = document.getElementById('gpa-form');
    if(gpaForm) gpaForm.addEventListener('submit', handleGPAFormSubmit);

    const statusForm = document.getElementById('status-form');
    if(statusForm) statusForm.addEventListener('submit', handleStatusFormSubmit);
}
// ... (โค้ดเดิม) ...

// 👇 เติมบรรทัดนี้ เพื่อให้ปุ่ม Save เรียกใช้ได้
window.handleStudentFormSubmit = handleStudentFormSubmit;