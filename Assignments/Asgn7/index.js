const db = require("./config/db");
const userService = require("./services/userService");
const courseService = require("./services/courseService");
const moduleService = require("./services/moduleService");

async function main() {
    try {
        // Users Management
        console.log("\n=== 1. Users Management ===");

        const newUserId = await userService.createUser(
            "Sneha Joshi",
            "sneha@sunbeam.com",
            "sneha123",
            "9876543299",
            "Junior Faculty",
            "FACULTY"
        );
        console.log("Created user ID:", newUserId);

        const allUsers = await userService.getAllUsers();
        console.log("All users count:", allUsers.length);

        const userById = await userService.getUserById(newUserId);
        console.log("User by ID:", userById);

        const userByEmail = await userService.getUserByEmail("sneha@sunbeam.com");
        console.log("User by email:", userByEmail);

        const updatedUserRows = await userService.updateUser(
            newUserId,
            "Sneha Kulkarni",
            "9876543288",
            "Senior Faculty"
        );
        console.log("Updated user affected rows:", updatedUserRows);

        const userStatusRows = await userService.updateUserStatus(newUserId, "INACTIVE");
        console.log("Updated user status affected rows:", userStatusRows);

        const deletedUserRows = await userService.deleteUser(newUserId);
        console.log("Deleted user affected rows:", deletedUserRows);

        // Courses Management
        console.log("\n=== 2. Courses Management ===");

        const newCourseId = await courseService.createCourse(
            "Python Full Stack",
            "Web development using Python, Django and React",
            "2026-03-01",
            "2026-05-15",
            100
        );
        console.log("Created course ID:", newCourseId);

        const allCourses = await courseService.getAllCourses();
        console.log("All courses count:", allCourses.length);

        const courseById = await courseService.getCourseById(newCourseId);
        console.log("Course by ID:", courseById);

        const updatedCourseRows = await courseService.updateCourse(
            newCourseId,
            "Python & Django Full Stack",
            "Complete web development with Python, Django and React",
            "2026-03-05",
            "2026-05-20",
            110
        );
        console.log("Updated course affected rows:", updatedCourseRows);

        const courseStatusRows = await courseService.updateCourseStatus(newCourseId, "UPCOMING");
        console.log("Updated course status affected rows:", courseStatusRows);

        const upcomingCourses = await courseService.getCoursesByStatus("UPCOMING");
        console.log("Upcoming courses:", upcomingCourses);

        // Modules Management
        console.log("\n=== 3. Modules Management ===");

        const newModuleId = await moduleService.createModule(
            newCourseId,
            "Django REST Framework",
            "Building REST APIs using DRF",
            30
        );
        console.log("Created module ID:", newModuleId);

        const allModules = await moduleService.getAllModules();
        console.log("All modules count:", allModules.length);

        const moduleById = await moduleService.getModuleById(newModuleId);
        console.log("Module by ID:", moduleById);

        const courseModules = await moduleService.getModulesByCourse(newCourseId);
        console.log("Modules for course ID", newCourseId, ":", courseModules);

        const updatedModuleRows = await moduleService.updateModule(
            newModuleId,
            "Django & DRF APIs",
            "Building secure REST APIs using Django REST Framework",
            35
        );
        console.log("Updated module affected rows:", updatedModuleRows);

        const moduleStatusRows = await moduleService.updateModuleStatus(newModuleId, "ACTIVE");
        console.log("Updated module status affected rows:", moduleStatusRows);

        const deletedModuleRows = await moduleService.deleteModule(newModuleId);
        console.log("Deleted module affected rows:", deletedModuleRows);

        const deletedCourseRows = await courseService.deleteCourse(newCourseId);
        console.log("Deleted course affected rows:", deletedCourseRows);
    } catch (err) {
        console.error("Database error:", err.message);
    } finally {
        await db.end();
    }
}

main();
