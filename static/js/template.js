document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("video");
    const progress = document.getElementById("progress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const fadeElements = document.querySelectorAll(".fade-in");

    // 1. Появление элементов при прокрутке
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.15 });

    fadeElements.forEach(el => observer.observe(el));

    // 2. Скролл-синхронизация видео, прогресс-бар и видимость кнопки "Вверх"
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollFraction = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;

        if (progress) {
            progress.style.width = `${scrollFraction * 100}%`;
        }

        if (video && video.duration) {
            video.currentTime = scrollFraction * video.duration;
        }

        if (scrollTopBtn) {
            if (scrollTop > 300) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        }
    });

    // 3. Плавный возврат наверх
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});