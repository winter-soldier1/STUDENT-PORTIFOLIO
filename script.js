// ==========================
// LOADER
// ==========================
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");
    if (loader) {
        loader.classList.add("fade");
        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }
});

// ==========================
// TYPEWRITER EFFECT
// ==========================
const typingElement = document.querySelector(".typing");
if (typingElement) {
    const words = [
        "STEM Scholar",
        "Future Software Engineer",
        "Cybersecurity Enthusiast",
        "AI Innovator",
        "Web Developer",
        "Technology Explorer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            typingElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentWord.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            typingElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }
        setTimeout(typeEffect, deleting ? 40 : 80);
    }
    typeEffect();
}

// ==========================
// REVEAL ANIMATION
// ==========================
const revealItems = document.querySelectorAll(".reveal, .card, .project-card, .glass-card");
function revealElements() {
    revealItems.forEach(item => {
        const top = item.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            item.classList.add("active");
        }
    });
}
window.addEventListener("scroll", revealElements);
revealElements();

// ==========================
// COUNTERS
// ==========================
const counters = document.querySelectorAll(".counter");
function animateCounter(counter) {
    const target = parseInt(counter.getAttribute("data-target"));
    let current = 0;
    const increment = target / 100;

    function updateCounter() {
        current += increment;
        if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target;
        }
    }
    updateCounter();
}

const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target.querySelector(".counter");
            if (counter && !counter.classList.contains("started")) {
                counter.classList.add("started");
                animateCounter(counter);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll(".card").forEach(card => {
    counterObserver.observe(card);
});

// ==========================
// NAVBAR EFFECT
// ==========================
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ==========================
// ACTIVE NAV LINKS
// ==========================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id") || "";
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");
        if (current && link.getAttribute("href").includes(current)) {
            link.classList.add("active-link");
        }
    });
});

// ==========================
// SCROLL TO TOP BUTTON
// ==========================
const scrollBtn = document.getElementById("scrollTopBtn");
if (scrollBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            scrollBtn.classList.add("show");
        } else {
            scrollBtn.classList.remove("show");
        }
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ==========================
// CURRENT YEAR
// ==========================
const yearElements = document.querySelectorAll(".year");
yearElements.forEach(el => {
    el.textContent = new Date().getFullYear();
});

// ==========================
// CONTACT FORM
// ==========================
const contactForm = document.querySelector("form");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        alert("Thank you for your message! I will get back to you soon.");
        contactForm.reset();
    });
}

// ==========================
// THEME TOGGLE
// ==========================
(function initTheme() {
    const themeToggle = document.getElementById("themeToggle");
    if (!themeToggle) return;

    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
    }

    themeToggle.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("theme", newTheme);
    });
})();