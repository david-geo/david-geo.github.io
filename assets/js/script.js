document.querySelectorAll(".education-progress").forEach((element) => {
    const target = Number(element.dataset.progress);

    const circle = element.querySelector(".progress-ring-fill");
    const number = element.querySelector(".progress-number");

    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Animate the circle
                circle.style.strokeDashoffset =
                    circumference * (1 - target / 100);

                // Animate the counter
                const duration = 1800;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease-out animation
                    const eased = 1 - Math.pow(1 - progress, 3);

                    number.textContent = Math.round(target * eased);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);

                // Trigger only once
                observer.unobserve(element);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(element);
});