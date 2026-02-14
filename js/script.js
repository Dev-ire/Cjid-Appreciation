// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Scroll Fade-in Animation
const faders = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", function () {
    const triggerBottom = window.innerHeight * 0.85;

    faders.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add("show");
        }
    });
});
