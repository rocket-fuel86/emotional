document.addEventListener("DOMContentLoaded", () => {
    const heroVideo = document.getElementById("heroVideo");
    const progress = document.getElementById("progress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const backBtn = document.getElementById("backBtn");
    const langBtn = document.getElementById("lang-btn");
    const i18nElements = document.querySelectorAll("[data-i18n]");

    const translations = {
        uk: {
            pageTitle: "Емпатія",
            btnLabel: "EN",
            backAria: "Повернутися на головну сторінку",
            backText: "Повернутися на головну",
            topAria: "Наверх",
            kicker: "ЕМОЦІЙНИЙ ІНТЕЛЕКТ",
            heroTitle: "ЕМПАТІЯ",
            block1Title: "Що таке емпатія",
            block1Text: "Емпатія — це глибинна навичка бачити світ очима іншого, не втрачаючи власних меж. Вона поєднує когнітивне розуміння мотивів співрозмовника та емоційний резонанс, дозволяючи створювати довіру, підтримувати у складні моменти й будувати здорові стосунки.",
            block2Title: "Три виміри емпатії",
            block2Text: "Психологи виокремлюють когнітивну емпатію (розуміння думок і перспективи іншого), емоційну емпатію (здатність щиро співпереживати) та емпатійну турботу — готовність підтримати дією тоді, коли людина цього справді потребує.",
            block3Title: "Як розвивати емпатію",
            block3Text: "Розвиток емпатії починається з активного слухання без поспішних оцінок і порад. Звертайте увагу на невербальні сигнали, ставте відкриті запитання та намагайтеся зрозуміти контекст, у якому перебуває співрозмовник, перш ніж робити висновки.",
            imagePlaceholder: "ЗОБРАЖЕННЯ",
            quoteText: "«Емпатія — це вміння почути те, що не було сказано словами, і побачити те, що приховано за зовнішньою реакцією».",
            quoteAuthor: "Карл Роджерс"
        },
        en: {
            pageTitle: "Empathy",
            btnLabel: "UA",
            backAria: "Back to home page",
            backText: "Back to home",
            topAria: "Back to top",
            kicker: "EMOTIONAL INTELLIGENCE",
            heroTitle: "EMPATHY",
            block1Title: "What is Empathy",
            block1Text: "Empathy is the deep ability to see the world through another person's eyes without losing your own boundaries. It combines cognitive understanding of someone's motives with emotional resonance, helping build trust, offer support in difficult moments, and nurture healthy relationships.",
            block2Title: "Three Dimensions of Empathy",
            block2Text: "Psychologists distinguish cognitive empathy (understanding another person's thoughts and perspective), emotional empathy (the ability to genuinely share feelings), and empathic concern — the readiness to support through action when someone truly needs it.",
            block3Title: "How to Develop Empathy",
            block3Text: "Developing empathy starts with active listening free of hasty judgments or unsolicited advice. Pay attention to nonverbal cues, ask open-ended questions, and seek to understand the other person's context before drawing conclusions.",
            imagePlaceholder: "IMAGE",
            quoteText: "“Empathy is the ability to hear what has not been said in words and to see what is hidden behind an outward reaction.”",
            quoteAuthor: "Carl Rogers"
        }
    };

    let currentLang = "uk";
    let langAnimationTimeout;

    function updateTexts(dict) {
        document.documentElement.lang = currentLang;
        document.title = dict.pageTitle;

        if (langBtn) {
            langBtn.textContent = dict.btnLabel;
        }
        if (backBtn) {
            backBtn.setAttribute("aria-label", dict.backAria);
        }
        if (scrollTopBtn) {
            scrollTopBtn.setAttribute("aria-label", dict.topAria);
        }

        i18nElements.forEach((el) => {
            const key = el.dataset.i18n;
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });
    }

    function applyLanguage(lang, animate = true) {
        const dict = translations[lang];
        clearTimeout(langAnimationTimeout);

        if (!animate) {
            updateTexts(dict);
            return;
        }

        i18nElements.forEach((el) => el.classList.add("is-hidden"));

        langAnimationTimeout = setTimeout(() => {
            updateTexts(dict);
            i18nElements.forEach((el) => el.classList.remove("is-hidden"));
        }, 180);
    }

    if (langBtn) {
        langBtn.addEventListener("click", () => {
            currentLang = currentLang === "uk" ? "en" : "uk";
            applyLanguage(currentLang, true);
        });
    }

    // Автозапуск и зацикливание hero-видео с учётом prefers-reduced-motion
    if (heroVideo) {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) {
            heroVideo.pause();
        } else {
            heroVideo.play().catch(() => { });
        }
    }

    // Прогресс-бар прокрутки и видимость кнопки "Наверх"
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollFraction = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;

        if (progress) {
            progress.style.width = `${scrollFraction * 100}%`;
        }

        if (scrollTopBtn) {
            if (scrollTop > 300) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    applyLanguage(currentLang, false);
});