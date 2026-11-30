// ==== ADMIN LOGIN AUTHENTICATION ====

// Set YOUR admin login details here
const ADMIN_USERNAME = "admin";  
const ADMIN_PASSWORD = "12345";  

// Form & message elements
const form = document.getElementById("adminForm");
const message = document.getElementById("message");

// Handle form login
form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Check if login matches admin credentials
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        message.style.color = "green";
        message.textContent = "Login successful! Redirecting...";

        // Redirect after short delay
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);
    } 
    else {
        message.style.color = "red";
        message.textContent = "Incorrect username or password!";
    }
});
