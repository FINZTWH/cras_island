/* ================================
   CRĀS ISLAND – PACKAGES.JS
   Includes:
   - FAQ Accordion
   - Auto Slider (Featured Offers)
   - Smooth Scroll for Category Cards
================================ */

/* -------------------------------
   FAQ ACCORDION
-------------------------------- */
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
        const answer = item.querySelector(".faq-answer");
        const arrow = item.querySelector(".arrow");

        // Close any open FAQ except the clicked one
        faqItems.forEach(other => {
            if (other !== item) {
                other.querySelector(".faq-answer").style.maxHeight = null;
                other.querySelector(".faq-answer").style.padding = "0 25px";
                other.querySelector(".arrow").style.transform = "rotate(0deg)";
            }
        });

        // Toggle clicked FAQ
        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            answer.style.padding = "0 25px";
            arrow.style.transform = "rotate(0deg)";
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            answer.style.padding = "15px 25px 25px";
            arrow.style.transform = "rotate(45deg)";
        }
    });
});


/* -------------------------------
   FEATURED SLIDER (Auto Scroll)
-------------------------------- */
const slider = document.querySelector(".slider");
let scrollAmount = 0;

function autoSlide() {
    if (!slider) return;

    const maxScroll = slider.scrollWidth - slider.clientWidth;

    scrollAmount += 2;

    if (scrollAmount >= maxScroll) {
        scrollAmount = 0; // restart from beginning
    }

    slider.scrollTo({
        left: scrollAmount,
        behavior: "smooth"
    });
}

// Slide every 60ms
setInterval(autoSlide, 60);


/* -------------------------------
   CATEGORY CARD SMOOTH HOVER LINK
-------------------------------- */
const categoryCards = document.querySelectorAll(".category-card a");

categoryCards.forEach(card => {
    card.addEventListener("click", (e) => {
        e.preventDefault();
        alert("This category page will be available soon!");
    });
});


/* -------------------------------
   OPTIONAL: MOBILE NAV MENU
   (Only activates if you add a hamburger button)
-------------------------------- */
// Uncomment if needed
/*
const menuBtn = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}
*/

