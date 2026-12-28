
// MOBILE NAVBAR

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// TYPING ANIMATION

const roles = [
    "MERN Stack Developer",
    "Frontend Developer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");
    const currentRole = roles[roleIndex];

    if (!deleting) {
        typing.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {
        typing.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();


// SKILL PROGRESS ANIMATION

const progressObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const progressBars = entry.target.querySelectorAll(".progress-fill");

            progressBars.forEach((bar) => {
                bar.style.width = bar.dataset.width;
            });

            progressObserver.unobserve(entry.target);
        }
    });

}, { threshold: 0.3 });

progressObserver.observe(document.querySelector(".skills-right"));
