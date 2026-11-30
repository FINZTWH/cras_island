document.addEventListener('DOMContentLoaded', () => {
    // Get the CTA button element
    const ctaButton = document.getElementById('cta-button');

    // Add a click event listener to the button
    ctaButton.addEventListener('click', () => {
        // Simple alert to simulate navigation or action
        alert('Activities include: Snorkeling, Kayaking, Sunset Cruises, and Beach Volleyball!');
        
        // Optionally, scroll down to the 'about' section
        const aboutSection = document.querySelector('.about');
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});