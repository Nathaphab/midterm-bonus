# Student Management System - Client-Server Architecture

## Project Information
- **Student Name:** [ณฐภาพ สายหล้า]
- **Student ID:** [67543210054-2]
- **Course:** ENGSE207 - Bonus Exam

## Architecture

### Before: Layered Architecture
- Single application
- Frontend + Backend ผูกติดกัน

### After: Client-Server Architecture
- **Backend:** REST API (Node.js + Express + SQLite)
- **Frontend:** Web Client (HTML + CSS + JavaScript)
- **Communication:** HTTP/JSON

## Project Structure

\`\`\`
midterm-bonus-67543210054-2/
├── backend/         # Server (VM)
└── frontend/        # Client (Local)
\`\`\`

## How to Run

### Backend (Server - VM)
\`\`\`bash
cd backend
npm install
npm start
# Server: http://localhost:3000
\`\`\`

### Frontend (Client - Local)
\`\`\`bash
cd frontend
# Open index.html in browser
# Or use: python3 -m http.server 8000
\`\`\`

## API Endpoints

[ระบุ endpoints ทั้งหมด]

## Screenshots

[เพิ่ม screenshots ของ UI]