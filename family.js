// Scroll Animation for Cards
const cards = document.querySelectorAll(".package-card, .activity-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});
