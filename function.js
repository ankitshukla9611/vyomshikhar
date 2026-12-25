
document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

});

document.addEventListener("DOMContentLoaded", function () {

    // ==========================================
    // 1. IMAGE SLIDER
    // ==========================================

    const slider = document.querySelector(".slider");
    const slides = document.querySelectorAll(".slide");
    const prev = document.querySelector(".prev");
    const next = document.querySelector(".next");
    const dotsContainer = document.querySelector(".dots");

    if (slider && slides.length > 0 && dotsContainer && prev && next) {

        let index = 0;
        let autoSlide;

        // Clear old dots
        dotsContainer.innerHTML = "";

        // Create slider dots
        slides.forEach((slide, i) => {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.classList.add("dot");
            dot.setAttribute("aria-label", `Go to slide ${i + 1}`);

            dot.addEventListener("click", function () {
                index = i;
                updateSlider();
                resetAutoSlide();
            });

            dotsContainer.appendChild(dot);
        });

        const dots = dotsContainer.querySelectorAll(".dot");

        // Update slider
        function updateSlider() {

            slider.style.transform =
                `translateX(-${index * 100}%)`;

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });
        }

        // Next slide
        function nextSlide() {
            index = (index + 1) % slides.length;
            updateSlider();
        }

        // Previous slide
        function prevSlide() {
            index = (index - 1 + slides.length) % slides.length;
            updateSlider();
        }

        // Automatic slider
        function startAutoSlide() {
            clearInterval(autoSlide);
            autoSlide = setInterval(nextSlide, 3000);
        }

        function resetAutoSlide() {
            startAutoSlide();
        }

        // Next button
        next.addEventListener("click", function () {
            nextSlide();
            resetAutoSlide();
        });

        // Previous button
        prev.addEventListener("click", function () {
            prevSlide();
            resetAutoSlide();
        });

        updateSlider();
        startAutoSlide();

        console.log("Slider initialized:", slides.length);

    } else {
        console.warn("Slider elements not found.");
    }


    // ==========================================
    // 2. SUBSCRIBE MODAL
    // ==========================================

    const subscribeBtn = document.getElementById("subscribeBtn");
    const modal = document.getElementById("subscribeModal");

    const closeBtn = modal
        ? modal.querySelector(".close")
        : null;

    const submitBtn = document.getElementById("submitBtn");

    const successMessage = modal
        ? modal.querySelector("#subscribeSuccessMessage") ||
          modal.querySelector("#successMessage")
        : null;

    // Open modal
    if (subscribeBtn && modal) {

        subscribeBtn.addEventListener("click", function () {
            modal.style.display = "block";
        });

    }

    // Close modal
    if (closeBtn && modal) {

        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
        });

    }

    // Close modal by clicking outside
    window.addEventListener("click", function (event) {

        if (modal && event.target === modal) {
            modal.style.display = "none";
        }

    });

    // Close modal with Escape key
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && modal) {
            modal.style.display = "none";
        }

    });

    // Subscribe message
    if (submitBtn && successMessage) {

        submitBtn.addEventListener("click", function () {

            successMessage.innerText =
                "Thank you for subscribing to VyomShikhar!";

        });

    }


    // ==========================================
    // 3. MOBILE HAMBURGER NAVIGATION
    // ==========================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        // Open and close menu
        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu after clicking any link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

        // Close menu with Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            }

        });

        console.log("Mobile navigation initialized.");

    } else {

        console.warn("Mobile navigation elements not found.");

    }


    // ==========================================
    // 4. WEBSITE INITIALIZATION COMPLETE
    // ==========================================

    console.log("VyomShikhar JavaScript loaded successfully!");

});
