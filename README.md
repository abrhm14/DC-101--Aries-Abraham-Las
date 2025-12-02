# Classroom Buddy — Attendance & Grade Tracker

## Overview
Classroom Buddy is a simple web application to manage students, take attendance, and record grades. Built with MySQL (backend), PHP (API), and frontend using HTML/CSS/JavaScript.

## Setup (Windows / Visual Studio / XAMPP)
1. Install XAMPP or another PHP + MySQL environment.
2. Place the `backend` and `frontend` folders in your web server document root (e.g., `C:/xampp/htdocs/classroom-buddy`).
3. Import the SQL file:
   - Open phpMyAdmin or MySQL CLI and run `sql/seed.sql` to create the database and sample data.
4. Edit `backend/db.php` if your MySQL username/password differs (default user `root` / blank password).
5. In the browser, open `http://localhost/classroom-buddy/frontend/index.html`.
6. If API path mismatches, adjust `apiBase` in `frontend/app.js` (default is `../backend`).

## Files included
- `sql/seed.sql` — schema + sample data
- `backend/*.php` — PHP API endpoints and DB connection
- `frontend/*` — frontend UI (index.html, styles.css, app.js)
- `README.md`, `report.md`

## Notes
- This is a minimal implementation to satisfy the course requirements. You can extend with authentication, better input validation, and UI improvements.
