document.addEventListener("DOMContentLoaded", () => {
    const topicKey = document.body.dataset.topic;
    const heroVideo = document.getElementById("heroVideo");
    const progress = document.getElementById("progress");
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    const backBtn = document.getElementById("backBtn");
    const langBtn = document.getElementById("lang-btn");
    const i18nElements = document.querySelectorAll("[data-i18n]");
    const i18nAltElements = document.querySelectorAll("[data-i18n-alt]");

    const COMMON_TRANSLATIONS = {
        uk: {
            btnLabel: "EN",
            backAria: "Повернутися на головну сторінку",
            backText: "Повернутися на головну",
            topAria: "Наверх"
        },
        en: {
            btnLabel: "UA",
            backAria: "Back to home page",
            backText: "Back to home",
            topAria: "Back to top"
        }
    };

    const TOPIC_TRANSLATIONS = {
        emotions: {
            uk: {
                pageTitle: "Емоції",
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
        },
        empathy: {
            uk: {
                pageTitle: "Емпатія",
                kicker: "ВНУТРІШНІЙ ЗВʼЯЗОК",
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
                kicker: "INNER CONNECTION",
                heroTitle: "EMPATHY",
                block1Title: "What is Empathy",
                block1Text: "Empathy is the ability to understand another person’s feelings and respond to them emotionally, while distinguishing between one’s own experiences and those of others. In simple terms, it means trying to understand what a person is feeling and how they view a situation, and testing your assumptions through conversation.",
                block2Title: "Three Dimensions of Empathy",
                block2Text: "Psychologists distinguish cognitive empathy (understanding another person's thoughts and perspective), emotional empathy (the ability to genuinely share feelings), and empathic concern - the readiness to support through action when someone truly needs it.",
                block3Title: "Sympathy, Compassion, and Empathy",
                block3Text: "Sympathy is feeling pity or emotional fondness from a distance, compassion is the sincere desire to ease another’s pain, and empathy is the ability to experience a situation through their eyes. While sympathy says “I feel sorry for you,” empathy connects with the other person’s state without superiority or detachment.",
                block4Title: "How to Develop Empathy",
                block4Text: "Developing empathy starts with active listening free of hasty judgments or unsolicited advice. Pay attention to nonverbal cues, ask open-ended questions, and seek to understand the other person's context before drawing conclusions.",
                quoteText: "“Empathy is the ability to hear what has not been said in words and to see what is hidden behind an outward reaction.”",
                quoteAuthor: "Carl Rogers"
            }
        },
        selfcontrol: {
            uk: {
                pageTitle: "Самоконтроль",
                kicker: "ВНУТРІШНЯ РІВНОВАГА",
                heroTitle: "САМОКОНТРОЛЬ",
                block1Title: "Що таке самоконтроль",
                block1Text: "Самоконтроль — це здатність керувати власними емоціями, імпульсами та поведінкою в моменти стресу або спокуси. Це не придушення почуттів і не жорстка заборона, а внутрішній фільтр, який дозволяє зберігати ясність думок і діяти відповідно до своїх цінностей, а не миттєвого пориву.",
                block2Title: "Пауза між стимулом і реакцією",
                block2Text: "Зовнішні подразники, критика чи тиск часу миттєво запускають захисні реакції. Усвідомлена пауза в кілька секунд дає мозку можливість переключитися з імпульсивного реагування на раціональний аналіз, допомагаючи обрати спокійну й конструктивну відповідь замість емоційного вибуху.",
                block3Title: "Як розвивати самоконтроль",
                block3Text: "Самоконтроль тренується через регулярні невеликі практики: техніки глибокого дихання, відстеження власних тригерів, чіткий режим відпочинку та планування рішень заздалегідь. Що краще ми розуміємо свій ресурс і межі, то легше утримувати баланс у складних ситуаях.",
                quoteText: "«Між стимулом і реакцією є проміжок. У цьому проміжку лежить наша свобода та сила обирати власну відповідь».",
                quoteAuthor: "Віктор Франкл"
            },
            en: {
                pageTitle: "Self-Control",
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
        }
    };

    const topicDict = TOPIC_TRANSLATIONS[topicKey];
    if (!topicDict) return;

    const LANG_STORAGE_KEY = 'ei_lang';
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    let currentLang = (savedLang === 'uk' || savedLang === 'en') ? savedLang : 'uk';
    let langAnimationTimeout;

    function getDict(lang) {
        return { ...COMMON_TRANSLATIONS[lang], ...topicDict[lang] };
    }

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
        currentLang = lang;
        localStorage.setItem(LANG_STORAGE_KEY, lang);

        const dict = getDict(lang);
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
            scrollTopBtn.classList.toggle("visible", scrollTop > 300);
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    applyLanguage(currentLang, false);

    window.addEventListener("pageshow", () => {
        const latestLang = localStorage.getItem(LANG_STORAGE_KEY);
        if ((latestLang === "uk" || latestLang === "en") && latestLang !== currentLang) {
            applyLanguage(latestLang, false);
        }
    });
});
