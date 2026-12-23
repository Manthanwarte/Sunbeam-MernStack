const db = require("../config/db");

// 1. Get all modules
async function getAllModules() {
    const [rows] = await db.query("SELECT * FROM modules");
    return rows;
}

// 2. Get a single module by ID
async function getModuleById(moduleId) {
    const [rows] = await db.query("SELECT * FROM modules WHERE module_id = ?", [moduleId]);
    return rows.length > 0 ? rows[0] : null;
}

// 3. Get all modules belonging to a specific course
async function getModulesByCourse(courseId) {
    const [rows] = await db.query("SELECT * FROM modules WHERE course_id = ?", [courseId]);
    return rows;
}

// 4. Create a new module
async function createModule(courseId, moduleName, description, plannedHours) {
    const sql = `
        INSERT INTO modules (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.query(sql, [courseId, moduleName, description, plannedHours]);
    return result.insertId;
}

// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const sql = `
        UPDATE modules
        SET module_name = ?, description = ?, planned_hours = ?
        WHERE module_id = ?
    `;
    const [result] = await db.query(sql, [moduleName, description, plannedHours, moduleId]);
    return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const sql = "UPDATE modules SET status = ? WHERE module_id = ?";
    const [result] = await db.query(sql, [status, moduleId]);
    return result.affectedRows;
}

// 7. Delete a module
async function deleteModule(moduleId) {
    const [result] = await db.query("DELETE FROM modules WHERE module_id = ?", [moduleId]);
    return result.affectedRows;
}

module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};
