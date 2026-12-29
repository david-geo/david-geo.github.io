document.querySelectorAll(".education-progress").forEach((element) => {
    const target = Number(element.dataset.progress);

    const circle = element.querySelector(".progress-ring-fill");
    const number = element.querySelector(".progress-number");

    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;

    let animationFrame;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                // Reset animation
                cancelAnimationFrame(animationFrame);

                circle.style.transition = "none";
                circle.style.strokeDashoffset = circumference;
                number.textContent = "0";

                // Force reset before replay
                circle.getBoundingClientRect();

                circle.style.transition = "stroke-dashoffset 1.8s ease";

                // Animate circle
                circle.style.strokeDashoffset =
                    circumference * (1 - target / 100);

                // Animate counter
                const duration = 1800;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    const eased = 1 - Math.pow(1 - progress, 3);

                    number.textContent = Math.round(target * eased);

                    if (progress < 1) {
                        animationFrame = requestAnimationFrame(updateCounter);
                    }
                }

                animationFrame = requestAnimationFrame(updateCounter);

            } else {
                // Reset when leaving viewport
                cancelAnimationFrame(animationFrame);

                circle.style.transition = "none";
                circle.style.strokeDashoffset = circumference;
                number.textContent = "0";
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(element);
});

document.querySelectorAll(".skill-number").forEach((counter) => {
    const target = Number(counter.dataset.count);
    const duration = 800;

    let animationFrame;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                // Reset counter
                cancelAnimationFrame(animationFrame);
                counter.textContent = "00";

                const startTime = performance.now();

                function animate(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    // Ease-out animation
                    const eased = 1 - Math.pow(1 - progress, 3);

                    const current = Math.round(target * eased);

                    counter.textContent = String(current).padStart(2, "0");

                    if (progress < 1) {
                        animationFrame = requestAnimationFrame(animate);
                    } else {
                        counter.textContent = String(target).padStart(2, "0");
                    }
                }

                animationFrame = requestAnimationFrame(animate);

            } else {
                // Reset when leaving viewport
                cancelAnimationFrame(animationFrame);
                counter.textContent = "00";
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(counter);
});