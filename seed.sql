-- Classroom Buddy: schema + sample data
CREATE DATABASE IF NOT EXISTS classroom_buddy_db;
USE classroom_buddy_db;

-- students
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_number VARCHAR(30) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- classes
CREATE TABLE IF NOT EXISTS classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_name VARCHAR(150) NOT NULL,
  description VARCHAR(255)
);

-- attendance
CREATE TABLE IF NOT EXISTS attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  class_id INT NOT NULL,
  date DATE NOT NULL,
  status ENUM('Present','Absent','Late') NOT NULL DEFAULT 'Present',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- assignments
CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  class_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  max_score DECIMAL(7,2) DEFAULT 100,
  due_date DATE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
);

-- grades
CREATE TABLE IF NOT EXISTS grades (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT NOT NULL,
  assignment_id INT NOT NULL,
  score DECIMAL(7,2) NOT NULL CHECK (score >= 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
  FOREIGN KEY (assignment_id) REFERENCES assignments(id) ON DELETE CASCADE
);

-- sample data
INSERT INTO classes (class_name, description) VALUES
('CC105 - Intro to Database Systems', 'Database fundamentals, SQL, design'),
('CC110 - Programming Fundamentals', 'Intro to programming with JavaScript and C#');

INSERT INTO students (student_number, first_name, last_name, email) VALUES
('2023-001', 'Juan', 'Dela Cruz', 'juan.delacruz@example.com'),
('2023-002', 'Maria', 'Santos', 'maria.santos@example.com'),
('2023-003', 'Pedro', 'Gomez', 'pedro.gomez@example.com');

INSERT INTO attendance (student_id, class_id, date, status) VALUES
(1,1,'2025-11-10','Present'),
(2,1,'2025-11-10','Absent'),
(3,1,'2025-11-10','Late'),
(1,1,'2025-11-12','Present'),
(2,1,'2025-11-12','Present');

INSERT INTO assignments (class_id, title, max_score, due_date) VALUES
(1,'Quiz 1',20,'2025-11-15'),
(1,'Midterm Exam',100,'2025-12-01');

INSERT INTO grades (student_id, assignment_id, score) VALUES
(1,1,18.5),
(2,1,15.0),
(3,1,12.0),
(1,2,85.0),
(2,2,78.5);
