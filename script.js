
/* =========================================
   T&T ENVIRONMENTAL HEALTH
   Main Website JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            });

        });

        // Close menu when clicking outside the navbar
        document.addEventListener("click", event => {

            if (!event.target.closest(".navbar")) {

                navLinks.classList.remove("show");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");

            }

        });

    }


    /* =========================================
       2. SMOOTH SCROLLING
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* =========================================
       3. ACTIVE NAVIGATION ON SCROLL
    ========================================= */

    const sections = document.querySelectorAll("section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop - 160) {

                currentSection = section.getAttribute("id");

            }

        });

        navigationLinks.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation);
    updateActiveNavigation();


    /* =========================================
       4. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".home-intro, .why-choose, .home-cta, .home-contact, " +
        ".service-card, .training-card, .hero-image, .hero-content"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {

            element.classList.add("reveal");
            revealObserver.observe(element);

        });

    }


    /* =========================================
       5. BACK TO TOP BUTTON
    ========================================= */

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =========================================
       6. CONTACT FORM - WHATSAPP
    ========================================= */

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document.getElementById("name")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            const phone = document.getElementById("phone")?.value.trim();
            const service = document.getElementById("service")?.value;
            const message = document.getElementById("message")?.value.trim();

            if (!name || !phone || !service || !message) {

                alert("Please complete all required fields.");
                return;

            }

            const whatsappNumber = "27817136819";

            const whatsappMessage =
                `Hello T&T Environmental Health Consulting & Training Services.%0A%0A` +
                `Name: ${encodeURIComponent(name)}%0A` +
                `Email: ${encodeURIComponent(email || "Not provided")}%0A` +
                `Phone: ${encodeURIComponent(phone)}%0A` +
                `Service Required: ${encodeURIComponent(service)}%0A` +
                `Message: ${encodeURIComponent(message)}`;

            const whatsappURL =
                `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

            window.open(whatsappURL, "_blank", "noopener,noreferrer");

        });

    }


    /* =========================================
       7. CURRENT YEAR IN FOOTER
    ========================================= */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =========================================
       8. CLOSE MOBILE MENU ON RESIZE
    ========================================= */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900 && menuToggle && navLinks) {

            navLinks.classList.remove("show");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

        }

    });


/* =========================================
   CONSULTATION BOOKING FORM
========================================= */

const consultationForm = document.getElementById("consultationForm");

if (consultationForm) {

    const dateInput = document.getElementById("consultDate");

    // Prevent users from selecting a past date
    if (dateInput) {
        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }

    consultationForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!consultationForm.checkValidity()) {
            consultationForm.reportValidity();
            return;
        }

        const formData = new FormData(consultationForm);

        const details = [
            "Hello T&T Environmental Health Consulting & Training Services.",
            "",
            "*NEW PRE-AUDIT CONSULTATION REQUEST*",
            "",
            `Full Name: ${formData.get("name")}`,
            `Contact Number: ${formData.get("phone")}`,
            `Email: ${formData.get("email") || "Not provided"}`,
            `Business / Organisation: ${formData.get("business") || "Not provided"}`,
            `Premises Location: ${formData.get("location")}`,
            `Service Required: ${formData.get("service")}`,
            `Preferred Date: ${formData.get("date") || "Not specified"}`,
            `Preferred Time: ${formData.get("time") || "Flexible"}`,
            "",
            "*Additional Information:*",
            formData.get("message"),
            "",
            "Please contact me regarding this consultation request."
        ];

        const whatsappNumber = "27817136819";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(details.join("\n"))}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });
}


// ==========================================
// PROFESSIONAL SERVICES INTERACTIVE TABS
// ==========================================

const serviceTabs = document.querySelectorAll(".service-tab");
const servicePanels = document.querySelectorAll(".service-panel");

function activateServiceTab(tab) {
    const selectedTab = tab.dataset.tab;

    serviceTabs.forEach(button => {
        const isActive = button === tab;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.setAttribute("tabindex", isActive ? "0" : "-1");
    });

    servicePanels.forEach(panel => {
        const isActive = panel.id === `service-panel-${selectedTab}`;

        panel.classList.toggle("active", isActive);
        panel.hidden = !isActive;
    });
}

serviceTabs.forEach(tab => {

    // Show content when hovering over a tab
    tab.addEventListener("mouseenter", () => {
        activateServiceTab(tab);
    });

    // Also allow clicking, especially on mobile
    tab.addEventListener("click", () => {
        activateServiceTab(tab);
    });

    // Keyboard accessibility
    tab.addEventListener("keydown", event => {
        const tabs = Array.from(serviceTabs);
        const currentIndex = tabs.indexOf(tab);

        let nextIndex = currentIndex;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else {
            return;
        }

        event.preventDefault();
        tabs[nextIndex].focus();
        activateServiceTab(tabs[nextIndex]);
    });
});

});

// TRAINING CARDS - MOBILE TAP INTERACTION

const trainingCards = document.querySelectorAll(".training-card");

trainingCards.forEach(card => {
    card.addEventListener("click", () => {

        if (window.matchMedia("(hover: none)").matches) {

            const isAlreadyOpen = card.classList.contains("is-open");

            // Close other cards
            trainingCards.forEach(otherCard => {
                otherCard.classList.remove("is-open");
            });

            // Toggle selected card
            if (!isAlreadyOpen) {
                card.classList.add("is-open");
            }
        }
    });
});

// AUTOMATIC FOOTER COPYRIGHT YEAR

const footerYear = document.getElementById("footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
