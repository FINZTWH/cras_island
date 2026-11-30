// Simple fade-in animation when scrolling
const cards = document.querySelectorAll(".lux-card");

const revealCards = () => {
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            card.classList.add("show");
        }
    });
};

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// Add animation styling
document.head.insertAdjacentHTML("beforeend", `
<style>
    .lux-card {
        opacity: 0;
        transform: translateY(30px);
        transition: 0.6s ease;
    }
    .lux-card.show {
        opacity: 1;
        transform: translateY(0);
    }
</style>
`);
