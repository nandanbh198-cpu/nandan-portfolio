
/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-links a");

// Open and close mobile menu
menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu after clicking a navigation link
navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});

// Close menu when clicking outside
document.addEventListener("click", (event) => {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});

// Close menu with Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    }

});


/* =====================================
   TYPING ANIMATION
===================================== */

const typingElement = document.getElementById("typing");

const words = [
    "Embedded Systems Engineer",
    "IoT Enthusiast",
    "Robotics Developer",
    "Electronics Engineer"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

const typingSpeed = 100;
const deletingSpeed = 55;
const pauseAfterTyping = 1500;
const pauseAfterDeleting = 400;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent = currentWord.substring(
            0,
            characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, pauseAfterTyping);

            return;
        }

        setTimeout(typeEffect, typingSpeed);

    } else {

        typingElement.textContent = currentWord.substring(
            0,
            characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

            setTimeout(typeEffect, pauseAfterDeleting);

            return;
        }

        setTimeout(typeEffect, deletingSpeed);

    }

}

// Start typing animation
if (typingElement) {

    if (reducedMotion) {

        typingElement.textContent = words[0];

    } else {

        typeEffect();

    }

}


/* =====================================
   ACTIVE NAVIGATION ON SCROLL
===================================== */

const sections = document.querySelectorAll("body section[id]");

function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

updateActiveNavigation();

/* =====================================
   REPEATING SCROLL ANIMATIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const animatedElements = document.querySelectorAll(
        ".section-title, .about-content, .skill-card, " +
        ".project-card, .education-card, " +
        ".achievement-card, .contact-details"
    );

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Show animation
                entry.target.classList.add("visible");

            } else {

                // Reset animation when element leaves screen
                entry.target.classList.remove("visible");

            }

        });

    }, {
        threshold: 0.15
    });

    animatedElements.forEach(element => {

        element.classList.add("scroll-reveal");

        observer.observe(element);

    });

});
