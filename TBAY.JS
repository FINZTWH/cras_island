/* ======================================================
   CRĀS ISLAND – TBAY.JS
   Adds interactions, animations & mobile navigation
========================================================= */

// =============== MOBILE NAVIGATION ===============
const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");

if (menuIcon) {
    menuIcon.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        menuIcon.classList.toggle("active");
    });
}



// =============== NAVBAR SCROLL SHADOW ===============
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});



// =============== SMOOTH SCROLL for internal links ===============
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    });
});



// =============== SCROLL ANIMATION ===============
const animatedElements = document.querySelectorAll(
    ".fade-in, .slide-right, .slide-up, .zoom-in"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.2 }
);

animatedElements.forEach((el) => observer.observe(el));



// =============== NEWSLETTER EMAIL CHECK ===============
const form = document.querySelector(".newsletter form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = form.querySelector("input").value;

        if (!email.includes("@") || !email.includes(".")) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Thank you for subscribing!");
        form.reset();
    });
}



// =============== AUTO-SCROLL GALLERY STRIP ===============
const strip = document.querySelector(".strip");

if (strip) {
    let scrollSpeed = 1;

    setInterval(() => {
        strip.scrollLeft += scrollSpeed;

        // Loop scroll
        if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth) {
            strip.scrollLeft = 0;
        }
    }, 20);
}


