document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const mainTitle = document.getElementById('main-title');
    const sectors = document.querySelectorAll('.sector');
    const langBtn = document.getElementById('lang-btn');
    const webcamRing = document.getElementById('webcam-ring');
    const ringTextPath = document.getElementById('ring-text-path');

    const LANG_STORAGE_KEY = 'ei_lang';
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    let currentLang = (savedLang === 'uk' || savedLang === 'en') ? savedLang : 'uk';

    const SECTOR_PAGES = {
        '1': 'emotions.html',
        '2': 'selfcontrol.html',
        '3': 'empathy.html'
    };

    const translations = {
        uk: {
            default: 'Емоційний інтелект',
            webcam: 'СКАНЕР ЕМОЦІЙ',
            sectors: { '1': 'ЕМОЦІЇ', '2': 'САМОКОНТРОЛЬ', '3': 'ЕМПАТІЯ' },
            btnLabel: 'EN'
        },
        en: {
            default: 'Emotional intelligence',
            webcam: 'EMOTION SCANNER',
            sectors: { '1': 'EMOTIONS', '2': 'SELF-CONTROL', '3': 'EMPATHY' },
            btnLabel: 'UA'
        }
    };

    let activeSector = null;
    let animationTimeout;

    function updateTitle(title, isDefault = false) {
        clearTimeout(animationTimeout);

        mainTitle.classList.add('is-hidden');

        animationTimeout = setTimeout(() => {
            mainTitle.textContent = title;

            mainTitle.classList.toggle('default', isDefault);
            mainTitle.classList.remove('is-hidden');
        }, 180);
    }

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem(LANG_STORAGE_KEY, lang);

        const dict = translations[lang];
        document.documentElement.lang = lang;
        langBtn.textContent = dict.btnLabel;

        sectors.forEach(sector => {
            sector.setAttribute('aria-label', dict.sectors[sector.dataset.sector]);
        });

        webcamRing.setAttribute('aria-label', dict.webcam);

        if (activeSector === 'webcam') {
            updateTitle(dict.webcam);
        } else if (activeSector) {
            updateTitle(dict.sectors[activeSector]);
        } else {
            updateTitle(dict.default, true);
        }

        if (ringTextPath) {
            ringTextPath.textContent = dict.webcam;
        }
    }

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'uk' ? 'en' : 'uk';
        applyLanguage(currentLang);
    });

    function activateSector(sector) {
        activeSector = sector.dataset.sector;

        body.setAttribute('data-active-sector', activeSector);
        updateTitle(translations[currentLang].sectors[activeSector]);
    }

    function deactivateSector() {
        activeSector = null;
        body.removeAttribute('data-active-sector');
        updateTitle(translations[currentLang].default, true);
    }

    function activateWebcamRing() {
        activeSector = 'webcam';
        body.removeAttribute('data-active-sector');
        updateTitle(translations[currentLang].webcam);
    }

    webcamRing.addEventListener('mouseover', event => {
        if (event.target === webcamRing) {
            activateWebcamRing();
        }
    });

    webcamRing.addEventListener('mouseleave', () => {
        if (activeSector === 'webcam') {
            deactivateSector();
        }
    });

    webcamRing.addEventListener('focus', () => {
        activateWebcamRing();
    });

    webcamRing.addEventListener('blur', () => {
        if (activeSector === 'webcam') {
            deactivateSector();
        }
    });

    webcamRing.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            webcamRing.click();
        }
    });

    webcamRing.addEventListener('click', event => {
        if (event.target === webcamRing) {
            window.location.href = 'webcam.html';
        }
    });

    sectors.forEach(sector => {
        sector.setAttribute('tabindex', '0');
        sector.setAttribute('role', 'button');

        sector.addEventListener('mouseenter', () => {
            activateSector(sector);
        });

        sector.addEventListener('mouseleave', () => {
            deactivateSector();
        });

        sector.addEventListener('focus', () => {
            activateSector(sector);
        });

        sector.addEventListener('blur', () => {
            deactivateSector();
        });

        sector.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                sector.click();
            }
        });

        sector.addEventListener('click', () => {
            const targetPage = SECTOR_PAGES[sector.dataset.sector];
            if (targetPage) {
                window.location.href = targetPage;
            }
        });
    });

    applyLanguage(currentLang);

    window.addEventListener('pageshow', () => {
        const latestLang = localStorage.getItem(LANG_STORAGE_KEY);
        if ((latestLang === 'uk' || latestLang === 'en') && latestLang !== currentLang) {
            applyLanguage(latestLang);
        }
    });
});