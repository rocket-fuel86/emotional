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
            block1Text: "Емпатія - це здатність розуміти переживання іншої людини та емоційно відгукуватися на них, розрізняючи власний і чужий досвід. Простими словами - намагатися зрозуміти, що відчуває людина і як вона бачить ситуацію, та перевіряти свої припущення в розмові.",
            block2Title: "Три виміри емпатії",
            block2Text: "Психологи виокремлюють когнітивну емпатію (розуміння думок і перспективи іншого), емоційну емпатію (здатність щиро співпереживати) та емпатійну турботу - готовність підтримати дією тоді, коли людина цього справді потребує.",
            block3Title: "Симпатія, співчуття та емпатія",
            block3Text: "Симпатія - це емоційна прихильність або жаль до людини з позиції спостерігача, співчуття - щире бажання полегшити її біль, а емпатія - здатність прожити ситуацію її очима. Якщо симпатія каже «мені тебе шкода», то емпатія допомагає відчути стан іншого без зверхності й дистанції.",
            block4Title: "Як розвивати емпатію",
            block4Text: "Розвиток емпатії починається з активного слухання без поспішних оцінок і порад. Звертайте увагу на невербальні сигнали, ставте відкриті запитання та намагайтеся зрозуміти контекст, у якому перебуває співрозмовник, перш ніж робити висновки.",
            quoteText: "«Емпатія - це вміння почути те, що не було сказано словами, і побачити те, що приховано за зовнішньою реакцією».",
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
            block1Text: "Empathy is the ability to understand another person’s feelings and respond to them emotionally, while distinguishing between one’s own experiences and those of others. In simple terms, it means trying to understand what a person is feeling and how they view a situation, and testing your assumptions through conversation.",
            block2Title: "Three Dimensions of Empathy",
            block2Text: "Psychologists distinguish cognitive empathy (understanding another person's thoughts and perspective), emotional empathy (the ability to genuinely share feelings), and empathic concern - the readiness to support through action when someone truly needs it.",
            block3Title: "Sympathy, Compassion, and Empathy",
            block3Text: "Sympathy is feeling pity or emotional fondness from a distance, compassion is the sincere desire to ease another’s pain, and empathy is the ability to experience a situation through their eyes. While sympathy says “I feel sorry for you,” empathy connects with the other person’s state without superiority or detachment.",
            block4Title: "How to Develop Empathy",
            block4Text: "Developing empathy starts with active listening free of hasty judgments or unsolicited advice. Pay attention to nonverbal cues, ask open-ended questions, and seek to understand the other person's context before drawing conclusions.",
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

    if (heroVideo) {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) {
            heroVideo.pause();
        } else {
            heroVideo.play().catch(() => { });
        }
    }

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