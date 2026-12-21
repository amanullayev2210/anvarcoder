"use strict";

// ==========================================
// ELEMENTS
// ==========================================

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const languageSelector = document.querySelector("#language-selector");


// ==========================================
// MOBILE NAVIGATION
// ==========================================

function closeMenu() {
    menuToggle.classList.remove("active");
    mainNav.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});


// ==========================================
// HEADER SCROLL EFFECT
// ==========================================

function handleHeaderScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
}

window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
});

handleHeaderScroll();


// ==========================================
// ACTIVE NAVIGATION ON SCROLL
// ==========================================

const navLinks = [...mainNav.querySelectorAll(".nav-link")];

const sections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(section => section !== null);

function updateActiveNavigation() {
    const scrollPosition =
        window.scrollY + header.offsetHeight + 140;

    let currentSection = sections[0];

    sections.forEach(section => {
        if (section.offsetTop <= scrollPosition) {
            currentSection = section;
        }
    });

    // Keep the final section active at the bottom of the page
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
    ) {
        currentSection = sections[sections.length - 1];
    }

    navLinks.forEach(link => {
        const isActive =
            link.getAttribute("href") === `#${currentSection.id}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
});

window.addEventListener("resize", updateActiveNavigation);

updateActiveNavigation();



// ==========================================
// THEME MANAGEMENT
// ==========================================

const THEME_KEY = "anvarnoir-theme";

function getPreferredTheme() {
    try {
        const savedTheme = localStorage.getItem(THEME_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
    } catch (error) {
        console.warn("Theme preference could not be read.", error);
    }

    try {
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    } catch (error) {
        return "light";
    }
}

function updateThemeIcon(theme) {
    if (theme === "dark") {
        themeIcon.innerHTML = `
            <path d="M20.9 13A9 9 0 0 1 11 3.1
            9 9 0 1 0 20.9 13Z"/>
        `;

        themeToggle.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2"/>
            <path d="M12 20v2"/>
            <path d="m4.93 4.93 1.42 1.42"/>
            <path d="m17.65 17.65 1.42 1.42"/>
            <path d="M2 12h2"/>
            <path d="M20 12h2"/>
            <path d="m6.35 17.65-1.42 1.42"/>
            <path d="m19.07 4.93-1.42 1.42"/>
        `;

        themeToggle.setAttribute("aria-label", "Switch to dark mode");
    }
}

function applyTheme(theme, save = false) {
    document.documentElement.dataset.theme = theme;

    updateThemeIcon(theme);

    if (save) {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch (error) {
            console.warn("Theme preference could not be saved.", error);
        }
    }
}

applyTheme(getPreferredTheme());

themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;

    applyTheme(
        currentTheme === "dark" ? "light" : "dark",
        true
    );
});



// ==========================================
// LANGUAGE SYSTEM
// ==========================================

const LANGUAGE_KEY = "anvarnoir-language";

const translations = {
    en: {
        "nav.home": "Home",
        "nav.about": "About",
        "nav.projects": "Projects",
        "nav.skills": "Skills",
        "nav.education": "Education",
        "nav.contact": "Contact",
        "hero.label": "SOFTWARE DEVELOPER",
        "hero.greetingPrefix": "Hello, I'm",
        "hero.greetingName": "Anvar",
        "hero.greetingSuffix": "Amanullayev.",
        "hero.role": "Software Developer",
        "hero.description": "I have been in the IT field for two years, developing my programming skills and exploring software development. I'm passionate about learning new technologies and building useful digital solutions.",
        "hero.projects": "View My Projects",
        "hero.contact": "Contact Me",
        "hero.social": "Find me on",
        "about.label": "GET TO KNOW ME",
        "about.title": "About Me",
        "about.paragraph1": "I'm Anvar Amanullayev, a Software Developer with two years of experience in the IT field. I'm interested in building practical digital solutions and continuously improving my programming skills.",
        "about.paragraph2": "I enjoy exploring new technologies, solving problems, and turning ideas into functional applications.",
        "projects.label": "MY WORK",
        "projects.title": "Featured Projects",
        "projects.description": "A selection of projects I've built while learning and developing my software development skills.",
        "projects.category.web": "WEB APPLICATION",
        "projects.category.landing": "LANDING PAGE",
        "projects.category.blog": "BLOG PLATFORM",
        "projects.category.bot": "TELEGRAM BOT",
        "projects.category.game": "BROWSER GAME",
        "projects.category.games": "GAME CATALOGUE",
        "projects.category.movies": "MOVIE CATALOGUE",
        "projects.category.books": "BOOK CATALOGUE",
        "projects.country": "Explore countries around the world with detailed information, region filters, search functionality, dark mode and a responsive interface.",
        "projects.calculator": "A responsive calculator with essential arithmetic operations, clear functionality and an undo feature.",
        "projects.telegraph": "A modern, responsive landing page presenting a messaging platform and its communication features.",
        "projects.finsweet": "A multi-page blog platform featuring articles, categories, author pages and user account interfaces.",
        "projects.cain": "A Telegram marketplace bot with product management, order tracking and administration features.",
        "projects.roadsigns": "An interactive traffic signs quiz featuring a scoring system, countdown timer, limited attempts and instant feedback.",
        "projects.gameexplorer": "A browser-based game catalogue with cover images, ratings, sorting options and external game information links.",
        "projects.movieexplorer": "A movie discovery application featuring dynamic search, movie posters, release information and IMDb links.",
        "projects.bookexplorer": "A digital book catalogue with cover images, authors, publication details, sorting options and theme switching.",
        "projects.demo": "Live Demo ",
        "projects.preview": "Preview Project ",
        "projects.github": "GitHub ",
        "skills.label": "MY EXPERTISE",
        "skills.title": "Skills & Technologies",
        "skills.description": "Technologies and tools I use while developing projects and improving my programming skills.",
        "skills.frontend": "Frontend Development",
        "skills.python": "Python & Automation",
        "skills.desktop": "Desktop Development",
        "skills.systems": "Operating Systems",
        "education.label": "MY BACKGROUND",
        "education.title": "Education & Learning",
        "education.description": "My learning journey in software development, from structured courses to independent practice.",
        "education.date1": "FEB 2024 — AUG 2024",
        "education.date2": "SEP 2024 — MAR 2025",
        "education.date3": "2025 — PRESENT",
        "education.course1": "Python / Software Engineering",
        "education.course2": "Frontend Development",
        "education.course3": "Independent Learning & Development",
        "education.description1": "Studied programming fundamentals and developed practical skills in Python and software development.",
        "education.description2": "Learned frontend development and practised building responsive websites using HTML, CSS and JavaScript.",
        "education.description3": "Continuously improving my programming skills through personal projects, experimentation and independent study.",
        "contact.label": "GET IN TOUCH",
        "contact.title": "Let's Work Together",
        "contact.description": "Have a question or an idea? Feel free to get in touch.",
        "contact.heading": "Let's talk about your project.",
        "contact.text": "I'm always interested in learning about new ideas, discussing projects and connecting with people in the software development community.",
        "contact.name": "Your name",
        "contact.namePlaceholder": "Enter your name",
        "contact.phone": "Phone number",
        "contact.phonePlaceholder": "Enter your phone number",
        "contact.message": "Message",
        "contact.messagePlaceholder": "Write your message...",
        "contact.consent": "I agree to have my submitted information used to respond to my message.",
        "contact.submit": "Send Message",
        "footer.description": "Software Developer focused on learning, building projects and creating useful digital solutions.",
        "footer.links": "Quick Links",
        "footer.connect": "Connect",
        "footer.rights": "All rights reserved.",
        "footer.credit": "Designed & Developed by Anvar.",
        "modal.label": "PROJECT PREVIEW",
        "modal.description": "This project is currently not deployed publicly. A live preview will be available in the future.",
        "modal.ok": "Understood",
        "contact.sending": "Sending...",
        "contact.success": "Your message has been sent successfully.",
        "contact.error": "Unable to send your message. Please try again."
    },

    uz: {
        "nav.home": "Bosh sahifa",
        "nav.about": "Men haqimda",
        "nav.projects": "Loyihalar",
        "nav.skills": "Ko'nikmalar",
        "nav.education": "Ta'lim",
        "nav.contact": "Aloqa",
        "hero.label": "DASTURCHI",
        "hero.greetingPrefix": "Salom, men",
        "hero.greetingName": "Anvar",
        "hero.greetingSuffix": "Amanullayev.",
        "hero.role": "Dasturiy ta'minot ishlab chiquvchisi",
        "hero.description": "Ikki yildan beri IT sohasida dasturlash ko'nikmalarimni rivojlantirib, dasturiy ta'minot yaratishni o'rganib kelmoqdaman. Yangi texnologiyalarni o'rganish va foydali raqamli yechimlar yaratishga qiziqaman.",
        "hero.projects": "Loyihalarimni ko'rish",
        "hero.contact": "Bog'lanish",
        "hero.social": "Ijtimoiy tarmoqlarim",
        "about.label": "TANISHIB OLAMIZ",
        "about.title": "Men haqimda",
        "about.paragraph1": "Men Anvar Amanullayevman, IT sohasida ikki yillik tajribaga ega dasturiy ta'minot ishlab chiquvchisiman. Amaliy raqamli yechimlar yaratish va dasturlash ko'nikmalarimni muntazam rivojlantirishga qiziqaman.",
        "about.paragraph2": "Yangi texnologiyalarni o'rganish, muammolarni hal qilish va g'oyalarni ishlaydigan ilovalarga aylantirishni yoqtiraman.",
        "projects.label": "LOYIHALARIM",
        "projects.title": "Tanlangan loyihalar",
        "projects.description": "Dasturlashni o'rganish va dasturiy ta'minot yaratish ko'nikmalarimni rivojlantirish davomida yaratgan loyihalarim.",
        "projects.category.web": "VEB-ILOVA",
        "projects.category.landing": "LANDING SAHIFA",
        "projects.category.blog": "BLOG PLATFORMASI",
        "projects.category.bot": "TELEGRAM BOT",
        "projects.category.game": "BRAUZER O'YINI",
        "projects.category.games": "O'YINLAR KATALOGI",
        "projects.category.movies": "FILMLAR KATALOGI",
        "projects.category.books": "KITOBLAR KATALOGI",
        "projects.country": "Dunyo mamlakatlarini batafsil ma'lumotlar, hududlar bo'yicha filtrlash, qidiruv, tungi rejim va moslashuvchan interfeys yordamida o'rganing.",
        "projects.calculator": "Asosiy arifmetik amallar, tozalash funksiyasi va bekor qilish imkoniyatiga ega moslashuvchan kalkulyator.",
        "projects.telegraph": "Xabar almashish platformasi va uning aloqa imkoniyatlarini namoyish etuvchi zamonaviy, moslashuvchan landing sahifa.",
        "projects.finsweet": "Maqolalar, kategoriyalar, muallif sahifalari va foydalanuvchi hisob interfeyslariga ega ko'p sahifali blog platformasi.",
        "projects.cain": "Mahsulotlarni boshqarish, buyurtmalarni kuzatish va administrator imkoniyatlariga ega Telegram savdo boti.",
        "projects.roadsigns": "Ball tizimi, ortga sanoq taymeri, cheklangan urinishlar va tezkor natijaga ega interaktiv yo'l belgilari viktorinasi.",
        "projects.gameexplorer": "O'yin muqovalari, reytinglar, saralash imkoniyatlari va tashqi ma'lumot havolalariga ega brauzer o'yinlar katalogi.",
        "projects.movieexplorer": "Dinamik qidiruv, film posterlari, chiqish sanalari va IMDb havolalariga ega film qidirish ilovasi.",
        "projects.bookexplorer": "Kitob muqovalari, mualliflar, nashr ma'lumotlari, saralash va mavzuni almashtirish imkoniyatlariga ega raqamli katalog.",
        "projects.demo": "Saytni ko'rish ",
        "projects.preview": "Loyihani ko'rish ",
        "projects.github": "GitHub ",
        "skills.label": "MENING KO'NIKMALARIM",
        "skills.title": "Ko'nikmalar va texnologiyalar",
        "skills.description": "Loyihalar yaratish va dasturlash ko'nikmalarimni rivojlantirishda foydalanadigan texnologiyalar va vositalar.",
        "skills.frontend": "Frontend dasturlash",
        "skills.python": "Python va avtomatlashtirish",
        "skills.desktop": "Desktop dasturlash",
        "skills.systems": "Operatsion tizimlar",
        "education.label": "MENING TA'LIMIM",
        "education.title": "Ta'lim va o'rganish",
        "education.description": "Dasturiy ta'minot yaratish bo'yicha o'rganish yo'lim: maxsus kurslardan mustaqil amaliyotgacha.",
        "education.date1": "FEV 2024 — AVG 2024",
        "education.date2": "SEN 2024 — MAR 2025",
        "education.date3": "2025 — HOZIRGACHA",
        "education.course1": "Python / Dasturiy ta'minot muhandisligi",
        "education.course2": "Frontend dasturlash",
        "education.course3": "Mustaqil o'rganish va rivojlanish",
        "education.description1": "Dasturlash asoslarini o'rgandim va Python hamda dasturiy ta'minot yaratish bo'yicha amaliy ko'nikmalarni rivojlantirdim.",
        "education.description2": "Frontend dasturlashni o'rgandim va HTML, CSS hamda JavaScript yordamida moslashuvchan veb-saytlar yaratishni mashq qildim.",
        "education.description3": "Shaxsiy loyihalar, tajribalar va mustaqil ta'lim orqali dasturlash ko'nikmalarimni muntazam rivojlantirib kelmoqdaman.",
        "contact.label": "BOG'LANISH",
        "contact.title": "Keling, Birgalikda Ishlaymiz",
        "contact.description": "Savolingiz yoki g'oyangiz bormi? Bemalol bog'laning.",
        "contact.heading": "Loyihangiz haqida suhbatlashamiz.",
        "contact.text": "Men har doim yangi g'oyalarni o'rganish, loyihalarni muhokama qilish va dasturiy ta'minot ishlab chiqish hamjamiyati vakillari bilan muloqot qilishga qiziqaman.",
        "contact.name": "Ismingiz",
        "contact.namePlaceholder": "Ismingizni kiriting",
        "contact.phone": "Telefon raqami",
        "contact.phonePlaceholder": "Telefon raqamingizni kiriting",
        "contact.message": "Xabar",
        "contact.messagePlaceholder": "Xabaringizni yozing...",
        "contact.consent": "Yuborgan ma'lumotlarimdan xabarimga javob berish maqsadida foydalanilishiga roziman.",
        "contact.submit": "Xabar yuborish",
        "footer.description": "O'rganish, loyihalar yaratish va foydali raqamli yechimlar ishlab chiqishga e'tibor qaratadigan dasturchi.",
        "footer.links": "Tezkor havolalar",
        "footer.connect": "Bog'lanish",
        "footer.rights": "Barcha huquqlar himoyalangan.",
        "footer.credit": "Anvar tomonidan ishlab chiqilgan.",
        "modal.label": "LOYIHA KO'RINISHI",
        "modal.description": "Ushbu loyiha hozircha ommaviy foydalanish uchun joylashtirilmagan. Jonli ko'rinish kelajakda taqdim etiladi.",
        "modal.ok": "Tushunarli",
        "contact.sending": "Yuborilmoqda...",
        "contact.success": "Xabaringiz muvaffaqiyatli yuborildi.",
        "contact.error": "Xabarni yuborib bo'lmadi. Qayta urinib ko'ring."
    },

    ru: {
        "nav.home": "Главная",
        "nav.about": "Обо мне",
        "nav.projects": "Проекты",
        "nav.skills": "Навыки",
        "nav.education": "Образование",
        "nav.contact": "Контакты",
        "hero.label": "РАЗРАБОТЧИК ПО",
        "hero.greetingPrefix": "Привет, я",
        "hero.greetingName": "Анвар",
        "hero.greetingSuffix": "Амануллаев.",
        "hero.role": "Разработчик программного обеспечения",
        "hero.description": "Я занимаюсь IT уже два года, развиваю навыки программирования и изучаю разработку программного обеспечения. Мне интересно осваивать новые технологии и создавать полезные цифровые решения.",
        "hero.projects": "Мои проекты",
        "hero.contact": "Связаться со мной",
        "hero.social": "Мои социальные сети",
        "about.label": "НЕМНОГО ОБО МНЕ",
        "about.title": "Обо мне",
        "about.paragraph1": "Я Анвар Амануллаев, разработчик программного обеспечения с двухлетним опытом в сфере IT. Мне интересно создавать практичные цифровые решения и постоянно развивать навыки программирования.",
        "about.paragraph2": "Мне нравится изучать новые технологии, решать задачи и превращать идеи в работающие приложения.",
        "projects.label": "Мои проекты",
        "projects.title": "Избранные проекты",
        "projects.description": "Подборка проектов, созданных в процессе изучения и развития навыков разработки программного обеспечения.",
        "projects.category.web": "ВЕБ-ПРИЛОЖЕНИЕ",
        "projects.category.landing": "ЛЕНДИНГ",
        "projects.category.blog": "БЛОГ-ПЛАТФОРМА",
        "projects.category.bot": "TELEGRAM-БОТ",
        "projects.category.game": "БРАУЗЕРНАЯ ИГРА",
        "projects.category.games": "КАТАЛОГ ИГР",
        "projects.category.movies": "КАТАЛОГ ФИЛЬМОВ",
        "projects.category.books": "КАТАЛОГ КНИГ",
        "projects.country": "Изучайте страны мира с подробной информацией, фильтрацией по регионам, поиском, тёмной темой и адаптивным интерфейсом.",
        "projects.calculator": "Адаптивный калькулятор с основными арифметическими операциями, функцией очистки и отмены действия.",
        "projects.telegraph": "Современная адаптивная целевая страница, представляющая платформу для обмена сообщениями и её возможности.",
        "projects.finsweet": "Многостраничная блог-платформа со статьями, категориями, страницами авторов и интерфейсами учётных записей.",
        "projects.cain": "Telegram-бот маркетплейса с управлением товарами, отслеживанием заказов и административными функциями.",
        "projects.roadsigns": "Интерактивная викторина по дорожным знакам с системой баллов, таймером, ограниченным числом попыток и мгновенной обратной связью.",
        "projects.gameexplorer": "Браузерный каталог игр с обложками, рейтингами, сортировкой и ссылками на дополнительную информацию.",
        "projects.movieexplorer": "Приложение для поиска фильмов с динамическим поиском, постерами, информацией о выходе и ссылками на IMDb.",
        "projects.bookexplorer": "Цифровой каталог книг с обложками, авторами, информацией об издании, сортировкой и переключением темы.",
        "projects.demo": "Демо-версия",
        "projects.preview": "Просмотр проекта ",
        "projects.github": "GitHub ",
        "skills.label": "МОИ НАВЫКИ",
        "skills.title": "Навыки и технологии",
        "skills.description": "Технологии и инструменты, которые я использую при разработке проектов и совершенствовании навыков программирования.",
        "skills.frontend": "Frontend-разработка",
        "skills.python": "Python и автоматизация",
        "skills.desktop": "Разработка настольных приложений",
        "skills.systems": "Операционные системы",
        "education.label": "МОЁ ОБРАЗОВАНИЕ",
        "education.title": "Образование и обучение",
        "education.description": "Мой путь в изучении разработки программного обеспечения: от организованных курсов до самостоятельной практики.",
        "education.date1": "ФЕВ 2024 — АВГ 2024",
        "education.date2": "СЕН 2024 — МАР 2025",
        "education.date3": "2025 — НАСТОЯЩЕЕ ВРЕМЯ",
        "education.course1": "Python / Разработка программного обеспечения",
        "education.course2": "Frontend-разработка",
        "education.course3": "Самостоятельное обучение и развитие",
        "education.description1": "Изучал основы программирования и развивал практические навыки работы с Python и разработки программного обеспечения.",
        "education.description2": "Изучал frontend-разработку и практиковался в создании адаптивных сайтов с помощью HTML, CSS и JavaScript.",
        "education.description3": "Постоянно совершенствую навыки программирования с помощью личных проектов, экспериментов и самостоятельного обучения.",
        "contact.label": "БУДУ РАД ОБЩЕНИЮ",
        "contact.title": "Давайте работать вместе",
        "contact.description": "Есть вопрос или идея? Буду рад вашему сообщению.",
        "contact.heading": "Давайте обсудим ваш проект.",
        "contact.text": "Мне всегда интересно узнавать о новых идеях, обсуждать проекты и общаться с представителями сообщества разработчиков программного обеспечения.",
        "contact.name": "Ваше имя",
        "contact.namePlaceholder": "Введите ваше имя",
        "contact.phone": "Номер телефона",
        "contact.phonePlaceholder": "Введите номер телефона",
        "contact.message": "Сообщение",
        "contact.messagePlaceholder": "Напишите ваше сообщение...",
        "contact.consent": "Я согласен на использование предоставленной информации для ответа на моё сообщение.",
        "contact.submit": "Отправить сообщение",
        "footer.description": "Разработчик программного обеспечения, который изучает новые технологии, создаёт проекты и полезные цифровые решения.",
        "footer.links": "Быстрые ссылки",
        "footer.connect": "Связаться",
        "footer.rights": "Все права защищены.",
        "footer.credit": "Разработано Анваром.",
        "modal.label": "ПРЕДВАРИТЕЛЬНЫЙ ПРОСМОТР",
        "modal.description": "Этот проект пока не опубликован в открытом доступе. Возможность ознакомиться с ним появится в будущем.",
        "modal.ok": "Понятно",
        "contact.sending": "Отправка...",
        "contact.success": "Ваше сообщение успешно отправлено.",
        "contact.error": "Не удалось отправить сообщение. Попробуйте ещё раз."
    }
};

function detectLanguage() {
    const supportedLanguages = ["en", "uz", "ru"];

    try {
        const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

        if (supportedLanguages.includes(savedLanguage)) {
            return savedLanguage;
        }
    } catch (error) {
        console.warn("Language preference could not be read.", error);
    }

    const browserLanguage = navigator.language
        .toLowerCase()
        .split("-")[0];

    return supportedLanguages.includes(browserLanguage)
        ? browserLanguage
        : "en";
}

function applyLanguage(language) {
    const dictionary = translations[language] || translations.en;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (Object.hasOwn(dictionary, key)) {
            element.textContent = dictionary[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (Object.hasOwn(dictionary, key)) {
            element.placeholder = dictionary[key];
        }
    });

    if (languageSelector) {
        languageSelector.value = language;
    }
}

let currentLanguage = detectLanguage();

applyLanguage(currentLanguage);

languageSelector.addEventListener("change", () => {
    currentLanguage = languageSelector.value;

    applyLanguage(currentLanguage);

    try {
        localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (error) {
        console.warn("Language preference could not be saved.", error);
    }
});

// ==========================================
// PROJECT PREVIEW MODAL
// ==========================================

const projectModal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalOk = document.getElementById("modal-ok");
const modalOverlay = document.querySelector(".modal-overlay");
const previewButtons = document.querySelectorAll(".preview-project-btn");

let lastFocusedElement = null;

function openProjectModal() {
    lastFocusedElement = document.activeElement;

    projectModal.classList.add("active");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    modalClose.focus();
}

function closeProjectModal() {
    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

previewButtons.forEach(button => {
    button.addEventListener("click", event => {
        event.preventDefault();
        openProjectModal();
    });
});

modalClose.addEventListener("click", closeProjectModal);
modalOk.addEventListener("click", closeProjectModal);
modalOverlay.addEventListener("click", closeProjectModal);

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        projectModal.classList.contains("active")
    ) {
        closeProjectModal();
    }
});

// ==========================================
// DYNAMIC COPYRIGHT YEAR
// ==========================================

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// ==========================================
// BACK TO TOP
// ==========================================

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 400);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth"
        });
    });
}

// Initialize AOS animations
if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 700,
        easing: "ease-out",
        once: true,
        offset: 80,
        disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
}

// =========================================
// CONTACT FORM
// =========================================

const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        const submitText = submitButton.querySelector(
            '[data-i18n="contact.submit"]'
        );

        const getTranslation = (key) => {
            const language = translations[currentLanguage] || translations.en;
            return language[key];
        };

        const formData = new FormData(contactForm);

        const payload = {
            name: formData.get("name"),
            phone: formData.get("phone"),
            message: formData.get("message"),
            consent: formData.get("consent") === "on"
        };

        // Show loading state
        submitButton.disabled = true;
        submitText.textContent = getTranslation("contact.sending");

        contactStatus.textContent = "";
        contactStatus.className = "contact-status";

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error("Message could not be sent.");
            }

            // Success
            contactStatus.textContent = getTranslation("contact.success");
            contactStatus.classList.add("success");

            contactForm.reset();

        } catch (error) {
            // Error
            contactStatus.textContent = getTranslation("contact.error");
            contactStatus.classList.add("error");

        } finally {
            submitButton.disabled = false;
            submitText.textContent = getTranslation("contact.submit");
        }
    });
}