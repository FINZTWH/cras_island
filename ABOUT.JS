// ================= FAQ TOGGLE =================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});

// ================= NAVBAR SCROLL EFFECT =================
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#052e4a";
        header.style.boxShadow = "0 3px 12px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "#0a3d62";
        header.style.boxShadow = "0 3px 10px rgba(0,0,0,0.2)";
    }
});

// ================= SCROLL ANIMATION =================
const revealElements = document.querySelectorAll(".mv-box, .story, .team-member, .faq-item");

function revealOnScroll() {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 50) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "0.8s ease-out";
});



