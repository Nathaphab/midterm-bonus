# API Tests

## 1. Get All Students
\`\`\`bash
curl http://localhost:3000/api/students
\`\`\`

## 2. Get Student by ID
\`\`\`bash
curl http://localhost:3000/api/students/1
\`\`\`

## 3. Create Student
\`\`\`bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "student_code": "6531503001",
    "first_name": "สมชาย",
    "last_name": "ใจดี",
    "email": "somchai@rmutl.ac.th",
    "major": "SE"
  }'
\`\`\`

# ... (เพิ่ม tests อื่นๆ)