CREATE DATABASE IF NOT EXISTS course_management_db;
USE course_management_db;

CREATE TABLE IF NOT EXISTS users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15) UNIQUE,
    designation VARCHAR(100),
    role VARCHAR(50) NOT NULL DEFAULT 'STAFF',
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    course_id INT PRIMARY KEY AUTO_INCREMENT,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS modules (
    module_id INT PRIMARY KEY AUTO_INCREMENT,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE
);

-- Sample data
INSERT INTO users (name, email, password, phone, designation, role, status) VALUES
    ('Rahul Patil', 'rahul@sunbeam.com', 'rahul123', '9876543210', 'Course Coordinator', 'ADMIN', 'ACTIVE'),
    ('Priya Sharma', 'priya@sunbeam.com', 'priya123', '9876543211', 'Senior Faculty', 'FACULTY', 'ACTIVE'),
    ('Amit Deshmukh', 'amit@sunbeam.com', 'amit123', '9876543212', 'Faculty', 'FACULTY', 'INACTIVE');

INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours, status) VALUES
    ('MERN Stack Development', 'Full stack web development using MongoDB, Express, React and Node.js', '2026-01-10', '2026-03-30', 120, 'ACTIVE'),
    ('Core Java', 'Object oriented programming and collections in Java', '2026-02-01', '2026-04-15', 80, 'UPCOMING');

INSERT INTO modules (course_id, module_name, description, planned_hours, status) VALUES
    (1, 'HTML & CSS', 'Basics of web structure and styling', 20, 'COMPLETED'),
    (1, 'JavaScript & DOM', 'Core JS concepts and DOM manipulation', 30, 'ACTIVE'),
    (1, 'Node.js & MySQL', 'Backend development and database connectivity', 35, 'UPCOMING'),
    (2, 'OOP Concepts', 'Classes, inheritance, polymorphism and abstraction', 25, 'UPCOMING');
