// ===============================
// FORM VALIDATION (login, register and contact forms)
// ===============================

const form = document.querySelector("#authForm, #contactForm");

if (form) {
    // Area that lists errors or the success message, read out by screen readers
    const feedback = document.createElement("div");
    feedback.className = "form-feedback";
    feedback.setAttribute("role", "alert");
    feedback.style.marginTop = "15px";
    feedback.style.fontWeight = "600";
    form.appendChild(feedback);

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = form.querySelector('input[type="email"]');
        const password = form.querySelector('input[type="password"]');
        const name = form.querySelector('input[name="name"]');
        const phone = form.querySelector('input[name="phone"]');
        const topic = form.querySelector('select[name="topic"]');
        const message = form.querySelector('textarea[name="message"]');

        const errors = [];

        if (name && name.value.trim() === "") {
            errors.push("Please enter your name.");
        }
        if (email && !email.checkValidity()) {
            errors.push("Please enter a valid email address.");
        }
        if (password && !password.checkValidity()) {
            errors.push("Password must be at least 8 characters, with one uppercase letter, one number and one special character.");
        }
        if (phone && phone.value.trim() !== "" && !/^\+?\d{7,15}$/.test(phone.value.trim())) {
            errors.push("Please enter a valid phone number (digits only).");
        }
        if (topic && topic.value === "") {
            errors.push("Please select a topic.");
        }
        if (message && message.value.trim() === "") {
            errors.push("Please enter a message.");
        }

        if (errors.length > 0) {
            feedback.style.color = "#C0392B";
            feedback.innerHTML = errors.map(err => `<p>${err}</p>`).join("");
            return;
        }

        // Login and register have no back end yet: go to the demo dashboard
        if (form.id === "authForm") {
            window.location.href = "dashboard.html";
            return;
        }

        // Contact form
        feedback.style.color = "#3FBDF1";
        feedback.textContent = "Message sent successfully!";
        form.reset();
        setTimeout(() => {
            feedback.textContent = "";
        }, 5000);
    });
}
