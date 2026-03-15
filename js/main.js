document.addEventListener("DOMContentLoaded", () => {
    /* --- Dark Mode Theme Toggle --- */
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector("i") : null;

    if (themeToggleBtn) {
        // Check local storage for preference
        const currentTheme = localStorage.getItem("theme");
        if (currentTheme === "dark") {
            document.body.classList.add("dark-mode");
            if (themeIcon) {
                themeIcon.classList.replace("fa-moon", "fa-sun");
            }
        }

        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            let theme = "light";

            if (document.body.classList.contains("dark-mode")) {
                theme = "dark";
                if (themeIcon) {
                    themeIcon.classList.replace("fa-moon", "fa-sun");
                }
            } else {
                if (themeIcon) {
                    themeIcon.classList.replace("fa-sun", "fa-moon");
                }
            }

            localStorage.setItem("theme", theme);
        });
    }

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById("mainNav");
    if (navbar) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                navbar.classList.add("navbar-scrolled");
            } else {
                navbar.classList.remove("navbar-scrolled");
            }
        });
    }

    /* --- Back to top button --- */
    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 100) {
                backToTop.classList.add("active");
            } else {
                backToTop.classList.remove("active");
            }
        });
        backToTop.addEventListener("click", (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        });
    }

    /* --- Typing Animation --- */
    const typedElement = document.querySelector(".typed");
    if (typedElement) {
        let items = typedElement.getAttribute("data-typed-items");
        if (items) {
            items = items.split(",");
            let itemIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typeSpeed = 70;
            let deleteSpeed = 35;
            let delayBetweenItems = 2000;

            function typeRoutine() {
                const currentItem = items[itemIndex].trim();

                if (isDeleting) {
                    typedElement.textContent = currentItem.substring(
                        0,
                        charIndex - 1,
                    );
                    charIndex--;
                } else {
                    typedElement.textContent = currentItem.substring(
                        0,
                        charIndex + 1,
                    );
                    charIndex++;
                }

                let typingDelay = isDeleting ? deleteSpeed : typeSpeed;

                if (!isDeleting && charIndex === currentItem.length) {
                    typingDelay = delayBetweenItems;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    itemIndex = (itemIndex + 1) % items.length;
                    typingDelay = 500;
                }

                setTimeout(typeRoutine, typingDelay);
            }

            // Start typing
            setTimeout(typeRoutine, 500);
        }
    }

    /* --- Counter Animation --- */
    const counters = document.querySelectorAll(".counter");
    let countersStarted = false;

    function startCounters() {
        counters.forEach((counter) => {
            const target = +counter.getAttribute("data-target");
            const duration = 2000; // ms
            const stepTime = Math.abs(Math.floor(duration / target));
            let current = 0;

            const timer = setInterval(() => {
                current += 1;
                counter.innerText = current;
                if (current >= target) {
                    counter.innerText = target;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    /* --- Intersection Observer for Animations --- */
    // Trigger progress bars and counters
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
    };

    const progressObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Animate progress bars
                const progressBars =
                    entry.target.querySelectorAll(".progress-bar");
                progressBars.forEach((bar) => {
                    const width = bar.getAttribute("aria-valuenow") + "%";
                    bar.style.width = width;
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const skillSection = document.querySelector(".skill-mf");
    if (skillSection) {
        progressObserver.observe(skillSection);
    }

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !countersStarted) {
                startCounters();
                countersStarted = true;
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const counterSection = document.querySelector(".section-counter");
    if (counterSection) {
        counterObserver.observe(counterSection);
    }
});

const date = document.querySelector(".date__now");
date.innerHTML = new Date().getFullYear();
console.log(date);
