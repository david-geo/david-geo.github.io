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

document.querySelectorAll(".skill-number").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const duration = 1800;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const startTime = performance.now();

                function animate(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    const eased = 1 - Math.pow(1 - progress, 3);

                    const current = Math.floor(target * eased);

                    counter.textContent = String(current).padStart(2, "0");

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    } else {
                        counter.textContent = String(target).padStart(2, "0");
                    }
                }

                requestAnimationFrame(animate);
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(counter);
});