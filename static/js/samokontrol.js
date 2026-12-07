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
            pageTitle: "Самоконтроль",
            btnLabel: "EN",
            backAria: "Повернутися на головну сторінку",
            backText: "Повернутися на головну",
            topAria: "Наверх",
            kicker: "ВНУТРІШНЯ РІВНОВАГА",
            heroTitle: "САМОКОНТРОЛЬ",
            block1Title: "Що таке самоконтроль",
            block1Text: "Самоконтроль — це здатність керувати власними емоціями, імпульсами та поведінкою в моменти стресу або спокуси. Це не придушення почуттів і не жорстка заборона, а внутрішній фільтр, який дозволяє зберігати ясність думок і діяти відповідно до своїх цінностей, а не миттєвого пориву.",
            block2Title: "Пауза між стимулом і реакцією",
            block2Text: "Зовнішні подразники, критика чи тиск часу миттєво запускають захисні реакції. Усвідомлена пауза в кілька секунд дає мозку можливість переключитися з імпульсивного реагування на раціональний аналіз, допомагаючи обрати спокійну й конструктивну відповідь замість емоційного вибуху.",
            block3Title: "Як розвивати самоконтроль",
            block3Text: "Самоконтроль тренується через регулярні невеликі практики: техніки глибокого дихання, відстеження власних тригерів, чіткий режим відпочинку та планування рішень заздалегідь. Що краще ми розуміємо свій ресурс і межі, то легше утримувати баланс у складних ситуаціях.",
            quoteText: "«Між стимулом і реакцією є проміжок. У цьому проміжку лежить наша свобода та сила обирати власну відповідь».",
            quoteAuthor: "Віктор Франкл"
        },
        en: {
            pageTitle: "Self-Control",
            btnLabel: "UA",
            backAria: "Back to home page",
            backText: "Back to home",
            topAria: "Back to top",
            kicker: "INNER BALANCE",
            heroTitle: "SELF-CONTROL",
            block1Title: "What Is Self-Control",
            block1Text: "Self-control is the ability to manage your emotions, impulses, and behavior in moments of stress or temptation. It is neither suppressing feelings nor rigid denial, but an inner filter that keeps your thinking clear and aligns your actions with your values rather than fleeting urges.",
            block2Title: "The Pause Between Stimulus and Response",
            block2Text: "External triggers, criticism, or time pressure instantly spark defensive reactions. A conscious pause of just a few seconds lets the brain shift from impulsive reacting to rational analysis, helping you choose a calm, constructive response instead of an emotional outburst.",
            block3Title: "How to Develop Self-Control",
            block3Text: "Self-control is strengthened through consistent small habits: deep breathing techniques, recognizing personal triggers, maintaining proper rest, and planning decisions ahead of time. The better we understand our energy and boundaries, the easier it becomes to stay balanced under pressure.",
            quoteText: "“Between stimulus and response there is a space. In that space is our power to choose our response.”",
            quoteAuthor: "Viktor Frankl"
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
