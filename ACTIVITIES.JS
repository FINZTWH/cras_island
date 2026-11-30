// =================== NAVIGATION MENU TOGGLE ===================

// Select elements
const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");
const navButtons = document.querySelector(".nav-buttons");

// Toggle mobile menu
menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    navButtons.classList.toggle("show");
});



// =================== MODAL FUNCTIONALITY ===================

// Open Modal
function openModal(title, description) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-desc").textContent = description;

    document.getElementById("modal").style.display = "flex";
}

// Close Modal
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Close modal by clicking outside the box
window.addEventListener("click", function (event) {
    const modal = document.getElementById("modal");
    const content = document.getElementById("modal-content");

    if (event.target === modal) {
        closeModal();
    }
});

// Close modal using ESC key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});
