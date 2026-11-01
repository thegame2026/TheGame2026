
/* =========================================
   THE GAME 2026
   WINTER EDITION — MAIN JAVASCRIPT
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

const GAME_CONFIG = {

    // Set the confirmed Winter opening date.
    // Format: YYYY-MM-DDTHH:mm:ss+01:00
    // Example format only, not an actual event date.

    winterEventDate: "",

    // Signal presentation
    signalStatus: "SIGNAL DETECTED",

    // Number of snow particles
    snowDesktop: 65,
    snowMobile: 25

};


/* =========================================
   INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeNavigation();
    initializeCountdown();
    initializeSnowfall();
    initializeScrollAnimations();
    initializeActiveNavigation();
    initializeHeader();
    initializeSignal();

    console.log(
        "%cTHE GAME 2026",
        "font-size:25px;font-weight:900;color:#c5edff;"
    );

    console.log(
        "%cWINTER EDITION // TRANSMISSION ACTIVE",
        "font-size:11px;letter-spacing:3px;color:#67b9e9;"
    );

});


/* =========================================
   MOBILE NAVIGATION
========================================= */

function initializeNavigation() {

    const toggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (!toggle || !navigation) return;

    toggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        toggle.classList.toggle("active", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("open");
            toggle.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("click", event => {

        if (
            !navigation.contains(event.target) &&
            !toggle.contains(event.target)
        ) {

            navigation.classList.remove("open");
            toggle.classList.remove("active");
            toggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   COUNTDOWN ENGINE
========================================= */

function initializeCountdown() {

    const elements = {
        days: document.getElementById("days"),
        hours: document.getElementById("hours"),
        minutes: document.getElementById("minutes"),
        seconds: document.getElementById("seconds")
    };

    const status = document.getElementById("countdownStatus");
    const eventDate = document.getElementById("eventDate");
    const grid = document.getElementById("countdownGrid");
    const complete = document.getElementById("countdownComplete");

    if (!grid || !status) return;

    const targetDate = GAME_CONFIG.winterEventDate
        ? new Date(GAME_CONFIG.winterEventDate)
        : null;

    // No date has been configured.

    if (!targetDate || Number.isNaN(targetDate.getTime())) {

        grid.hidden = true;
        complete.hidden = true;

        status.textContent = "WINTER OPENING / DATE TO BE ANNOUNCED";

        if (eventDate) {
            eventDate.textContent = "EVENT DATE UNCONFIRMED";
        }

        return;

    }

    grid.hidden = false;

    if (eventDate) {

        eventDate.textContent = targetDate.toLocaleString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZoneName: "short"
        });

    }

    function updateCountdown() {

        const now = Date.now();
        const difference = targetDate.getTime() - now;

        if (difference <= 0) {

            grid.hidden = true;
            complete.hidden = false;

            status.textContent = "WINTER OPENING / EVENT STARTED";

            return false;

        }

        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference / (1000 * 60 * 60)) % 24
        );

        const minutes = Math.floor(
            (difference / (1000 * 60)) % 60
        );

        const seconds = Math.floor(
            (difference / 1000) % 60
        );

        elements.days.textContent = String(days).padStart(2, "0");
        elements.hours.textContent = String(hours).padStart(2, "0");
        elements.minutes.textContent = String(minutes).padStart(2, "0");
        elements.seconds.textContent = String(seconds).padStart(2, "0");

        return true;

    }

    updateCountdown();

    const countdownInterval = setInterval(() => {

        if (!updateCountdown()) {
            clearInterval(countdownInterval);
        }

    }, 1000);

}


/* =========================================
   SNOWFALL SYSTEM
========================================= */

function initializeSnowfall() {

    const layer = document.getElementById("snowLayer");

    if (!layer) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const mobile = window.innerWidth < 600;

    const count = mobile
        ? GAME_CONFIG.snowMobile
        : GAME_CONFIG.snowDesktop;

    for (let i = 0; i < count; i++) {

        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";

        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * -25;

        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.opacity = Math.random() * .6 + .2;
        snowflake.style.animationDuration = `${duration}s`;
        snowflake.style.animationDelay = `${delay}s`;

        layer.appendChild(snowflake);

    }

}


/* =========================================
   SIGNAL SYSTEM
========================================= */

function initializeSignal() {

    const status = document.getElementById("signalStatus");

    if (!status) return;

    status.textContent = GAME_CONFIG.signalStatus;

    // The waveform is animated through CSS.
    // Its visual animation does not represent
    // an actual measured signal strength.

}


/* =========================================
   SCROLL REVEAL
========================================= */

function initializeScrollAnimations() {

    const elements = document.querySelectorAll(
        ".section-heading, .story-content, " +
        ".signal-grid, .signal-message, " +
        ".winter-content, .transmission-entry, " +
        ".archive-card"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elements.forEach(element => {
        observer.observe(element);
    });

}


/* =========================================
   ACTIVE NAVIGATION
========================================= */

function initializeActiveNavigation() {

    const sections = document.querySelectorAll(".page-section");
    const links = document.querySelectorAll(".nav-link");

    if (!sections.length || !links.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const id = entry.target.id;

            links.forEach(link => {

                const active = link.getAttribute("href") === `#${id}`;

                link.classList.toggle("active", active);

            });

        });

    }, {
        rootMargin: "-25% 0px -55% 0px"
    });

    sections.forEach(section => {
        observer.observe(section);
    });

}


/* =========================================
   HEADER SCROLL EFFECT
========================================= */

function initializeHeader() {

    const header = document.getElementById("header");

    if (!header) return;

    function updateHeader() {

        header.classList.toggle(
            "header-scrolled",
            window.scrollY > 50
        );

    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

}
