-- 1. Create and select the database
CREATE DATABASE IF NOT EXISTS college_db;
USE college_db;

-- 2. Create a table
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    course VARCHAR(50),
    marks INT
);

-- 3. Insert sample records
INSERT INTO students (name, course, marks) VALUES
('Aarav', 'MERN Stack', 88),
('Priya', 'Python', 92),
('Rohan', 'MySQL', 85);

-- 4. View the data
SELECT * FROM students;