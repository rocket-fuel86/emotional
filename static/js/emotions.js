document.addEventListener("DOMContentLoaded", () => {
    const heroVideo = document.getElementById("heroVideo");
    const progress = document.getElementById("progress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const backBtn = document.getElementById("backBtn");
    const langBtn = document.getElementById("lang-btn");
    const i18nElements = document.querySelectorAll("[data-i18n]");
    const i18nAltElements = document.querySelectorAll("[data-i18n-alt]");

    const translations = {
        uk: {
            pageTitle: "Емоції",
            btnLabel: "EN",
            backAria: "Повернутися на головну сторінку",
            backText: "Повернутися на головну",
            topAria: "Наверх",
            kicker: "ВНУТРІШНІЙ СВІТ",
            heroTitle: "ЕМОЦІЇ",
            block1Title: "Що таке емоції",
            block1Text: "Емоції — це миттєві психофізіологічні реакції на події, думки або зовнішні стимули, які допомагають нам оцінити ситуацію та швидко зреагувати на неї. Вони не бувають «поганими» чи «хорошими» — кожна емоція виконує роль внутрішнього компаса, сигналізуючи про наші потреби, межі та цінності.",
            block2Title: "Спектр базових емоцій",
            block2Text: "Психологи виокремлюють базові емоції — радість, смуток, страх, гнів, подив та відразу, які універсально проявляються в усіх культурах. На їхній основі формуються складніші переживання: натхнення, тривога, вдячність або ностальгія, що створюють унікальну палітру людського досвіду.",
            block3Title: "Емоції, почуття та настрій",
            block3Text: "Емоції виникають миттєво й тривають від кількох секунд до кількох хвилин у відповідь на конкретний тригер. Почуття — це глибші й стійкіші стани, осмислені через наш досвід (наприклад, любов чи довіра), а настрій — тривалий емоційний фон, який визначає загальне сприйняття дня.",
            block4Title: "Усвідомлення та регуляція емоцій",
            block4Text: "Емоційна зрілість полягає не в придушенні переживань, а в умінні вчасно їх помітити, назвати та прожити екологічно. Коротка пауза перед реакцією, глибоке дихання та запитання «Що саме я зараз відчуваю і чому?» допомагають перетворити імпульс на свідомий вибір.",
            quoteText: "«Емоції — це не перешкода на шляху до розуму, а мова, якою наш внутрішній світ говорить із нами про те, що справді має значення».",
            quoteAuthor: "Антоніо Дамасіо"
        },
        en: {
            pageTitle: "Emotions",
            btnLabel: "UA",
            backAria: "Back to home page",
            backText: "Back to home",
            topAria: "Back to top",
            kicker: "INNER WORLD",
            heroTitle: "EMOTIONS",
            block1Title: "What Are Emotions",
            block1Text: "Emotions are immediate psychophysiological reactions to events, thoughts, or external stimuli that help us evaluate a situation and respond quickly. They are neither “good” nor “bad”—each emotion acts as an internal compass, signaling our needs, boundaries, and values.",
            block2Title: "The Spectrum of Basic Emotions",
            block2Text: "Psychologists identify basic emotions—joy, sadness, fear, anger, surprise, and disgust—that are universally expressed across cultures. Upon this foundation, more complex feelings emerge, such as inspiration, anxiety, gratitude, or nostalgia, creating the unique palette of human experience.",
            block3Title: "Emotions, Feelings, and Mood",
            block3Text: "Emotions arise instantly and last from a few seconds to a few minutes in response to a specific trigger. Feelings are deeper, more enduring states shaped by our experience (such as love or trust), while mood is a prolonged emotional background that colors how we perceive the day.",
            block4Title: "Emotional Awareness and Regulation",
            block4Text: "Emotional maturity is not about suppressing what we feel, but about noticing, naming, and processing emotions in a healthy way. Taking a brief pause before reacting, breathing deeply, and asking “What am I feeling right now and why?” turns an impulse into a conscious choice.",
            quoteText: "“Emotions are not a luxury or an obstacle to reason, but the language through which our inner world tells us what truly matters.”",
            quoteAuthor: "Antonio Damasio"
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

        i18nAltElements.forEach((el) => {
            const key = el.dataset.i18nAlt;
            if (dict[key]) {
                el.setAttribute("alt", dict[key]);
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