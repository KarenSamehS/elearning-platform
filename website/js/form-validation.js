document.querySelector("form").addEventListener("submit", function(e) {
    // Prevent default form submission
    e.preventDefault();

    // Get form fields
    const email = document.getElementById("email");
    const password = document.getElementById("password"); // for login forms
    const name = document.querySelector('input[name="name"]');
    const phone = document.querySelector('input[name="phone"]');
    const topic = document.querySelector('select[name="topic"]');
    const message = document.querySelector('textarea[name="message"]');

    // Placeholder for success message (create if not exists)
    let successMessage = document.getElementById("successMessage");
    if (!successMessage) {
        successMessage = document.createElement("div");
        successMessage.id = "successMessage";
        successMessage.style.color = "#3FBDF1";
        successMessage.style.fontWeight = "600";
        successMessage.style.marginTop = "15px";
        this.appendChild(successMessage);
    }
    successMessage.style.display = "none"; // hide initially

    // Flag to track validation
    let valid = true;

    //  Email validation
    if (email && !email.checkValidity()) {
        alert("Please enter a valid email address.");
        valid = false;
    }

    //  Password validation (if exists, e.g., login form)
    if (password && !password.checkValidity()) {
        alert("Password must meet the requirements.");
        valid = false;
    }

    //  Name validation (required)
    if (name && name.value.trim() === "") {
        alert("Please enter your name.");
        valid = false;
    }

    //  Topic validation (required)
    if (topic && topic.value === "") {
        alert("Please select a topic.");
        valid = false;
    }

    //  Message validation (required)
    if (message && message.value.trim() === "") {
        alert("Please enter a message.");
        valid = false;
    }

    //  Optional phone validation (numbers only)
    if (phone && phone.value.trim() !== "" && !/^\+?\d{7,15}$/.test(phone.value.trim())) {
        alert("Please enter a valid phone number (digits only).");
        valid = false;
    }

    // If everything is valid, show "Message Sent" and reset the form
    if (valid) {
        successMessage.textContent = "Message Sent Successfully!";
        successMessage.style.display = "block";
        this.reset();

        // Optional: hide message after 5 seconds
        setTimeout(() => {
            successMessage.style.display = "none";
        }, 5000);
    }
});