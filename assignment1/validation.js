const form = document.getElementById("registerForm");
const fields = ["name", "email", "mobile", "password", "confirmPassword"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^03\d{2}\d{7}$/;

// Return the error message for one field
function getError(id, value) {
    if (value === "") {
        return "This field is required";
    }
    if (id === "email" && !emailPattern.test(value)) {
        return "Invalid email address";
    }
    if (id === "mobile" && !mobilePattern.test(value)) {
        return "Format must be 03XXXXXXXXX";
    }
    if (id === "password" && value.length < 8) {
        return "Minimum 8 characters";
    }
    if (id === "confirmPassword" && value !== document.getElementById("password").value) {
        return "Passwords do not match";
    }
    return "";
}

// Validate before submission
form.addEventListener("submit", function (event) {
    event.preventDefault();
    let hasError = false;

    fields.forEach(function (id) {
        const message = getError(id, document.getElementById(id).value);
        document.getElementById(id + "Error").textContent = message;
        if (message !== "") {
            hasError = true;
        }
    });

    document.getElementById("success").textContent = hasError ? "" : "Registration Successful!";
});
