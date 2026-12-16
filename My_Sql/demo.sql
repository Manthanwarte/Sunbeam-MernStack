CREATE DATABASE dkte_db;

USE dkte_db;

CREATE TABLE students(
    rollno INT,
    name VARCHAR(20),
    email VARCHAR(50),
    city VARCHAR(15)
);

INSERT INTO students(rollno, name,email, city) VALUES(1,"Anil","anil@gmail.com","mumbai");
INSERT INTO students(rollno, name,email, city) VALUES(2,"Mukesh","mukesh@gmail.com","pune");
INSERT INTO students(rollno, name,email, city) VALUES(3,"Rahul","rahul@gmail.com","nagpur");

UPDATE students SET city="mumbai" WHERE rollno = 2; 
UPDATE students SET city="pune" WHERE rollno = 1; 

SELECT * FROM students;

DELETE FROM students WHERE rollno=3;
SELECT * FROM students;