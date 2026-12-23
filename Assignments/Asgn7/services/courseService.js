const db = require("../config/db");

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await db.query("SELECT * FROM courses");
    return rows;
}

// 2. Get a single course by ID
async function getCourseById(courseId) {
    const [rows] = await db.query("SELECT * FROM courses WHERE course_id = ?", [courseId]);
    return rows.length > 0 ? rows[0] : null;
}

// 3. Create a new course
async function createCourse(courseName, description, startDate, endDate, totalPlannedHours) {
    const sql = `
        INSERT INTO courses (course_name, description, start_date, end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    ]);
    return result.insertId;
}

// 4. Update course details
async function updateCourse(courseId, courseName, description, startDate, endDate, totalPlannedHours) {
    const sql = `
        UPDATE courses
        SET course_name = ?, description = ?, start_date = ?, end_date = ?, total_planned_hours = ?
        WHERE course_id = ?
    `;
    const [result] = await db.query(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours,
        courseId
    ]);
    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const sql = "UPDATE courses SET status = ? WHERE course_id = ?";
    const [result] = await db.query(sql, [status, courseId]);
    return result.affectedRows;
}

// 6. Delete a course
async function deleteCourse(courseId) {
    const [result] = await db.query("DELETE FROM courses WHERE course_id = ?", [courseId]);
    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.query("SELECT * FROM courses WHERE status = ?", [status]);
    return rows;
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
