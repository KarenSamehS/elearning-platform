document.addEventListener("DOMContentLoaded", function () {

    // Fake logged-in student
    const studentName = "Sprints";

    document.getElementById("welcome-message").textContent =
        `Welcome back, ${studentName} 👋`;

    // Fake enrolled courses
    const enrolledCourses = [
        { title: "Web Development Bootcamp", progress: 70 },
        { title: "Machine Learning Basics", progress: 35 }
    ];

    const coursesContainer = document.getElementById("enrolled-courses");

    coursesContainer.innerHTML = enrolledCourses.map(course => `
        <div class="course-progress-card">
            <h3>${course.title}</h3>

            <div class="progress-bar">
                <div class="progress-fill"
                     style="width: ${course.progress}%;">
                </div>
            </div>

            <p>${course.progress}% Completed</p>
        </div>
    `).join("");

    // Recent Activity
    const activity = [
        "Completed Lesson: CSS Flexbox",
        "Started Lesson: Linear Regression",
        "Left a review on Web Development Bootcamp"
    ];

    document.getElementById("recent-activity").innerHTML =
        activity.map(item => `<li>✔ ${item}</li>`).join("");

});