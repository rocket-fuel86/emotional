const TRANSLATIONS = {
    uk: {
        pageTitle: 'Емоційний Інтелект — Розпізнавання емоцій',
        btnLabel: 'EN',
        backLabel: 'Повернутися на головну',
        emotions: {
            happy: 'Ви щасливий (-а). Так тримати!',
            neutral: 'Ви спокійний (-а) та врівноважений (-а).',
            sad: 'Ви виглядаєте сумним (-ою). Все обов’язково налагодиться!',
            surprised: 'Ви здивований (-а)! Щось привернуло вашу увагу?',
            angry: 'Ви сердитий (-а). Зробіть глибокий вдих і видих.',
            fearful: 'Ви відчуваєте тривогу. Ви в безпеці, все добре.',
            disgusted: 'Вам щось не до вподоби. Спробуйте перемкнути увагу.'
        },
        status: {
            loadingModels: 'Завантаження моделі розпізнавання...',
            requestingCamera: 'Надайте доступ до камери...',
            noFace: 'Подивіться в камеру, щоб розпізнати емоцію...',
            libError: 'Не вдалося завантажити бібліотеку розпізнавання. Оновіть сторінку.',
            modelError: 'Помилка завантаження моделі розпізнавання. Перевірте наявність папки models або інтернет-з’єднання.',
            permissionDenied: 'Доступ до камери заблоковано. Дозвольте використання камери в налаштуваннях браузера.',
            notFound: 'Веб-камеру не знайдено на вашому пристрої.',
            genericCameraError: 'Натисніть кнопку нижче, щоб надати доступ до камери.'
        },
        buttons: {
            retry: 'Спробувати ще раз',
            enableCamera: 'Увімкнути камеру'
        }
    },
    en: {
        pageTitle: 'Emotional Intelligence — Emotion Recognition',
        btnLabel: 'UA',
        backLabel: 'Back to home',
        emotions: {
            happy: 'You look happy. Keep it up!',
            neutral: 'You look calm and balanced.',
            sad: 'You look sad. Everything will definitely get better!',
            surprised: 'You look surprised! Did something catch your attention?',
            angry: 'You look angry. Take a deep breath in and out.',
            fearful: 'You seem anxious. You are safe, everything is okay.',
            disgusted: 'Something seems off-putting. Try shifting your focus.'
        },
        status: {
            loadingModels: 'Loading recognition model...',
            requestingCamera: 'Please allow camera access...',
            noFace: 'Look into the camera to recognize your emotion...',
            libError: 'Failed to load recognition library. Please refresh the page.',
            modelError: 'Failed to load recognition model. Check the models folder or your internet connection.',
            permissionDenied: 'Camera access is blocked. Allow camera usage in your browser settings.',
            notFound: 'No webcam was found on your device.',
            genericCameraError: 'Tap the button below to grant camera access.'
        },
        buttons: {
            retry: 'Try again',
            enableCamera: 'Enable camera'
        }
    }
};

const MODEL_SOURCES = ['./static/models'];

const videoEl = document.getElementById('video');
const permissionCardEl = document.getElementById('permissionCard');
const statusTextEl = document.getElementById('statusText');
const retryCameraBtn = document.getElementById('retryCameraBtn');
const emotionCapsuleEl = document.getElementById('emotionCapsule');
const emotionTextEl = document.getElementById('emotionText');
const backButton = document.getElementById('backButton');
const backButtonLabel = document.getElementById('backButtonLabel');
const langBtn = document.getElementById('lang-btn');

const SMOOTHING_WINDOW = 6;
const DETECTION_INTERVAL_MS = 180;
const NO_FACE_TIMEOUT_MS = 1200;

const LANG_STORAGE_KEY = 'ei_lang';
const savedLang = localStorage.getItem(LANG_STORAGE_KEY);
let currentLang = (savedLang === 'uk' || savedLang === 'en') ? savedLang : 'uk';
let modelsReady = false;
let detectionTimer = null;
let expressionHistory = [];
let lastFaceTimestamp = 0;

let currentStatusKey = 'loadingModels';
let currentRetryKey = 'enableCamera';
let currentCaptionState = { type: 'status', key: 'loadingModels' };
let currentDisplayedText = TRANSLATIONS[currentLang].status.loadingModels;
let textSwapTimeout = null;
let langSwapTimeout = null;

function getDict() {
    return TRANSLATIONS[currentLang];
}

function getCaptionText(state) {
    const dict = getDict();
    if (state.type === 'emotion') {
        return dict.emotions[state.key] || dict.emotions.neutral;
    }
    return dict.status[state.key] || dict.status.loadingModels;
}

function setEmotionCaption(nextState) {
    currentCaptionState = nextState;
    const nextText = getCaptionText(nextState);

    if (currentDisplayedText === nextText) return;
    currentDisplayedText = nextText;

    if (textSwapTimeout) {
        clearTimeout(textSwapTimeout);
    }

    emotionCapsuleEl.classList.add('is-updating');
    textSwapTimeout = setTimeout(() => {
        emotionTextEl.textContent = nextText;
        emotionCapsuleEl.classList.remove('is-updating');
    }, 150);
}

function setPermissionStatus(statusKey, retryKey = null) {
    currentStatusKey = statusKey;
    statusTextEl.textContent = getDict().status[statusKey];

    if (retryKey) {
        currentRetryKey = retryKey;
        retryCameraBtn.textContent = getDict().buttons[retryKey];
        retryCameraBtn.style.display = 'inline-block';
    } else {
        retryCameraBtn.style.display = 'none';
    }
}

function applyLanguage(lang, animate = true) {
    currentLang = lang;
    localStorage.setItem(LANG_STORAGE_KEY, lang);

    const dict = getDict();

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    langBtn.textContent = dict.btnLabel;
    backButton.setAttribute('aria-label', dict.backLabel);

    clearTimeout(langSwapTimeout);

    if (!animate) {
        backButtonLabel.textContent = dict.backLabel;
        statusTextEl.textContent = dict.status[currentStatusKey];
        retryCameraBtn.textContent = dict.buttons[currentRetryKey];

        clearTimeout(textSwapTimeout);
        const immediateText = getCaptionText(currentCaptionState);
        currentDisplayedText = immediateText;
        emotionTextEl.textContent = immediateText;
        emotionCapsuleEl.classList.remove('is-updating');
        return;
    }

    backButtonLabel.classList.add('is-hidden');
    statusTextEl.classList.add('is-hidden');
    retryCameraBtn.classList.add('is-hidden');
    setEmotionCaption(currentCaptionState);

    langSwapTimeout = setTimeout(() => {
        backButtonLabel.textContent = dict.backLabel;
        statusTextEl.textContent = dict.status[currentStatusKey];
        retryCameraBtn.textContent = dict.buttons[currentRetryKey];

        backButtonLabel.classList.remove('is-hidden');
        statusTextEl.classList.remove('is-hidden');
        retryCameraBtn.classList.remove('is-hidden');
    }, 180);
}

langBtn.addEventListener('click', () => {
    const nextLang = currentLang === 'uk' ? 'en' : 'uk';
    applyLanguage(nextLang, true);
});

async function loadEmotionModels() {
    if (typeof faceapi === 'undefined') {
        setPermissionStatus('libError');
        return false;
    }

    for (const modelUri of MODEL_SOURCES) {
        try {
            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(modelUri),
                faceapi.nets.faceExpressionNet.loadFromUri(modelUri)
            ]);
            modelsReady = true;
            return true;
        } catch (err) {
            console.warn(`Не вдалося завантажити ваги з ${modelUri}:`, err);
        }
    }

    setPermissionStatus('modelError', 'retry');
    return false;
}

function getSmoothedDominantEmotion(expressions) {
    expressionHistory.push(expressions);
    if (expressionHistory.length > SMOOTHING_WINDOW) {
        expressionHistory.shift();
    }

    const emotions = Object.keys(TRANSLATIONS.uk.emotions);
    let dominantEmotion = 'neutral';
    let maxAverage = -1;

    for (const emotion of emotions) {
        let sum = 0;
        for (const frame of expressionHistory) {
            sum += frame[emotion] || 0;
        }
        const avg = sum / expressionHistory.length;
        if (avg > maxAverage) {
            maxAverage = avg;
            dominantEmotion = emotion;
        }
    }

    return dominantEmotion;
}

function startEmotionDetectionLoop() {
    if (detectionTimer) {
        clearInterval(detectionTimer);
    }

    const detectorOptions = new faceapi.TinyFaceDetectorOptions({
        inputSize: 160,
        scoreThreshold: 0.45
    });

    lastFaceTimestamp = performance.now();

    detectionTimer = setInterval(async () => {
        if (videoEl.paused || videoEl.ended || videoEl.readyState < 2) {
            return;
        }

        try {
            const detection = await faceapi
                .detectSingleFace(videoEl, detectorOptions)
                .withFaceExpressions();

            const now = performance.now();

            if (detection && detection.expressions) {
                lastFaceTimestamp = now;
                const emotionKey = getSmoothedDominantEmotion(detection.expressions);
                setEmotionCaption({ type: 'emotion', key: emotionKey });
            } else if (now - lastFaceTimestamp > NO_FACE_TIMEOUT_MS) {
                expressionHistory = [];
                setEmotionCaption({ type: 'status', key: 'noFace' });
            }
        } catch (err) {
            console.error('Помилка під час аналізу кадру:', err);
        }
    }, DETECTION_INTERVAL_MS);
}

async function startCameraSession() {
    permissionCardEl.classList.remove('is-hidden');

    if (!modelsReady) {
        setPermissionStatus('loadingModels');
        setEmotionCaption({ type: 'status', key: 'loadingModels' });
        const loaded = await loadEmotionModels();
        if (!loaded) return;
    }

    setPermissionStatus('requestingCamera');

    try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('Браузер не підтримує getUserMedia.');
        }

        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'user'
            },
            audio: false
        });

        videoEl.srcObject = stream;

        videoEl.onloadedmetadata = () => {
            videoEl.play();
            videoEl.classList.add('is-ready');
            permissionCardEl.classList.add('is-hidden');
            setEmotionCaption({ type: 'status', key: 'noFace' });
            startEmotionDetectionLoop();
        };
    } catch (error) {
        console.warn('Не вдалося отримати доступ до веб-камери:', error);
        if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
            setPermissionStatus('permissionDenied', 'enableCamera');
        } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
            setPermissionStatus('notFound', 'enableCamera');
        } else {
            setPermissionStatus('genericCameraError', 'enableCamera');
        }
    }
}

retryCameraBtn.addEventListener('click', () => {
    startCameraSession();
});

backButton.addEventListener('click', (e) => {
    if (window.history.length > 1) {
        e.preventDefault();
        window.history.back();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang, false);
    startCameraSession();
});

window.addEventListener('pageshow', () => {
    const latestLang = localStorage.getItem(LANG_STORAGE_KEY);
    if ((latestLang === 'uk' || latestLang === 'en') && latestLang !== currentLang) {
        applyLanguage(latestLang, false);
    }
});