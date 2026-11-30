// Scroll to packages smoothly
document.querySelector(".hero-btn").addEventListener("click", () => {
    document.querySelector("#packages").scrollIntoView({
        behavior: "smooth"
    });
});
