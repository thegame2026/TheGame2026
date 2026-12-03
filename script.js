
// ==========================================
// THE GAME 2026
// A MINECRAFT CHRISTMAS EXPERIENCE
// ==========================================


// ==========================================
// NAVIGATION
// ==========================================

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");


// Mobile menu

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu after navigating

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Navbar scroll effect

function updateNavbar() {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateNavbar, { passive: true });

updateNavbar();


// ==========================================
// CINEMATIC SNOW EFFECT
// ==========================================

const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let snowflakes = [];
let animationFrame = null;

const isMobile = () => window.innerWidth < 760;

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createSnow();

}


function createSnow() {

    snowflakes = [];

    const amount = isMobile() ? 40 : 100;

    for (let i = 0; i < amount; i++) {

        snowflakes.push({

            x: Math.random() * window.innerWidth,

            y: Math.random() * window.innerHeight,

            size: Math.random() * 3 + 1,

            speed: Math.random() * 1.2 + 0.35,

            drift: Math.random() * 0.7 - 0.35,

            opacity: Math.random() * 0.55 + 0.2,

            phase: Math.random() * Math.PI * 2

        });

    }

}


function drawSnow() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    snowflakes.forEach(snow => {

        snow.phase += 0.008;

        snow.x += snow.drift + Math.sin(snow.phase) * 0.25;

        snow.y += snow.speed;

        // Pixel-inspired snow particles

        ctx.fillStyle = `rgba(235, 246, 255, ${snow.opacity})`;

        ctx.fillRect(
            Math.round(snow.x),
            Math.round(snow.y),
            snow.size,
            snow.size
        );

        // Reposition snow after it leaves the screen

        if (snow.y > window.innerHeight + 10) {

            snow.y = -10;
            snow.x = Math.random() * window.innerWidth;

        }

        if (snow.x > window.innerWidth + 10) {
            snow.x = -10;
        }

        if (snow.x < -10) {
            snow.x = window.innerWidth + 10;
        }

    });

    animationFrame = requestAnimationFrame(drawSnow);

}


resizeCanvas();

if (!reducedMotion) {
    drawSnow();
}

window.addEventListener("resize", resizeCanvas);


// ==========================================
// SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ==========================================
// IMAGE PLACEHOLDERS
// ==========================================

const websiteImages = document.querySelectorAll(
    ".hero-background img, " +
    ".showcase-image img, " +
    ".build-image img, " +
    ".atmosphere-image img, " +
    ".train-showcase-image img, " +
    ".gallery-image img, " +
    ".final-background img"
);


function markMissingImage(img) {

    img.parentElement.classList.add("missing-image");

}


websiteImages.forEach(img => {

    img.addEventListener("error", () => {
        markMissingImage(img);
    });

    // Handle cached or already failed images

    if (img.complete && img.naturalWidth === 0) {
        markMissingImage(img);
    }

});


// ==========================================
// CINEMATIC SCREENSHOT GALLERY
// ==========================================

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");

const lightboxPrev = document.getElementById("lightboxPrev");

const lightboxNext = document.getElementById("lightboxNext");

const lightboxCounter = document.getElementById("lightboxCounter");

const galleryButtons = [
    ...document.querySelectorAll("[data-lightbox]")
];

let currentImage = 0;


function openLightbox(index) {

    currentImage = index;

    updateLightbox();

    lightbox.classList.add("active");

    lightbox.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


function closeLightbox() {

    lightbox.classList.remove("active");

    lightbox.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


function updateLightbox() {

    const button = galleryButtons[currentImage];

    if (!button) return;

    lightboxImage.src = button.dataset.lightbox;

    lightboxImage.alt =
        button.querySelector("img")?.alt || "Christmas screenshot";

    lightboxCounter.textContent =
        `${String(currentImage + 1).padStart(2, "0")} / ${String(galleryButtons.length).padStart(2, "0")}`;

}


function nextImage() {

    currentImage++;

    if (currentImage >= galleryButtons.length) {
        currentImage = 0;
    }

    updateLightbox();

}


function previousImage() {

    currentImage--;

    if (currentImage < 0) {
        currentImage = galleryButtons.length - 1;
    }

    updateLightbox();

}


// Open gallery images

galleryButtons.forEach((button, index) => {

    button.addEventListener("click", () => {
        openLightbox(index);
    });

});


// Gallery controls

lightboxClose.addEventListener("click", closeLightbox);

lightboxNext.addEventListener("click", nextImage);

lightboxPrev.addEventListener("click", previousImage);


// Close when clicking outside the image

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Keyboard controls

document.addEventListener("keydown", event => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        previousImage();
    }

});


// ==========================================
// PAGE LOADED
// ==========================================

console.log(
    "%c THE GAME 2026 ",
    "background:#27714c;color:white;font-size:16px;font-weight:bold;padding:10px;"
);

console.log(
    "A Minecraft Christmas Experience loaded successfully."
);


/* ==========================================
   THE GAME 2026 - CHRISTMAS COUNTDOWN
========================================== */

// Countdown target:
// December 25, 2026 at midnight in the Netherlands.

const christmasTarget = new Date(
    "2026-12-19T00:14:00+01:00"
).getTime();

const countdownDays = document.getElementById("countdown-days");
const countdownHours = document.getElementById("countdown-hours");
const countdownMinutes = document.getElementById("countdown-minutes");
const countdownSeconds = document.getElementById("countdown-seconds");

const countdownKicker = document.getElementById("countdown-kicker");
const countdownDate = document.getElementById("countdown-date");


function updateChristmasCountdown() {

    const now = Date.now();
    const distance = christmasTarget - now;

    // Check that countdown elements exist.
    if (
        !countdownDays ||
        !countdownHours ||
        !countdownMinutes ||
        !countdownSeconds
    ) {
        return false;
    }

    // Christmas has arrived.
    if (distance <= 0) {

        countdownDays.textContent = "00";
        countdownHours.textContent = "00";
        countdownMinutes.textContent = "00";
        countdownSeconds.textContent = "00";

        if (countdownKicker) {
            countdownKicker.textContent = "IT'S CHRISTMAS!";
        }

        if (countdownDate) {
            countdownDate.textContent = "MERRY CHRISTMAS!";
        }

        return false;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    countdownDays.textContent = String(days).padStart(2, "0");
    countdownHours.textContent = String(hours).padStart(2, "0");
    countdownMinutes.textContent = String(minutes).padStart(2, "0");
    countdownSeconds.textContent = String(seconds).padStart(2, "0");

    return true;
}


// Update immediately when the page loads.

updateChristmasCountdown();


// Update every second.

const christmasCountdownInterval = setInterval(() => {

    const active = updateChristmasCountdown();

    if (!active) {
        clearInterval(christmasCountdownInterval);
    }

}, 1000);
