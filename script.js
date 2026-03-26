const translations = {
    ar: {
        "nav-home": "الرئيسية", "nav-about": "عني", "nav-projects": "المشاريع", "nav-contact": "تواصل معي",
        "hero-title": "أهلاً، أنا <span class='highlight'>يوسف</span>",
        "hero-desc": "مطور أندرويد (Java & Kotlin) متخصص في بناء تطبيقات عصرية باستخدام Jetpack Compose و XML.",
        "btn-work": "مشاهدة أعمالي", 
        "about-title": "عني",
        "about-text": "أنا يوسف، طالب في هندسة الاتصالات والإلكترونيات ومطور أندرويد شغوف. أعمل على سد الفجوة بين المبادئ الهندسية المعقدة وتجارب الهاتف المحمول السلسة. أركز حالياً على تطوير تطبيقات أندرويد الأصلية (Native)، وأبحث عن فرصة عمل كمطور جونيور أو تدريب (Internship) حيث يمكنني استغلال مهاراتي التقنية لبناء تطبيقات عالية الجودة والنمو ضمن فريق محترف.",
        "skills-title": "المهارات التقنية",
        "projects-title": "المشاريع", "contact-title": "تواصل معي",
        "contact-text-desc": "تواصل معي الآن عبر منصتك المفضلة:",
        "call-me": "اتصل بي", "footer": "صنع بكل حب بواسطة Horus © 2026"
    },
    en: {
        "nav-home": "Home", "nav-about": "About", "nav-projects": "Projects", "nav-contact": "Contact",
        "hero-title": "Hi, I'm <span class='highlight'>Youssef</span>",
        "hero-desc": "Android Developer (Java & Kotlin) specializing in modern apps with Jetpack Compose and XML.",
        "btn-work": "View My Work", 
        "about-title": "About Me",
        "about-text": "I'm Youssef, a Communications and Electronics Engineering student and a dedicated Android Developer. I bridge the gap between complex engineering principles and sleek mobile experiences. Currently focusing on Native Android development, I am seeking a Junior position or an internship where I can leverage my technical skills to build high-quality applications and grow within a professional team.",
        "skills-title": "Technical Skills",
        "projects-title": "Projects", "contact-title": "Contact Me",
        "contact-text-desc": "Contact me now on your favorite platform:",
        "call-me": "Call Me", "footer": "Made with love by Horus © 2026"
    }
};
const langBtn = document.getElementById('lang-btn');
const themeBtn = document.getElementById('theme-btn');
const body = document.body;
const htmlTag = document.getElementById('main-html');
let currentLang = 'ar';

// تحديث اللغة
langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateUI();
});

// تحديث الثيم
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    themeBtn.querySelector('i').classList.toggle('fa-moon');
    themeBtn.querySelector('i').classList.toggle('fa-sun');
});

// مراقبة السكرول للـ Navbar والروابط النشطة
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    window.scrollY > 50 ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');

    let current = "";
    document.querySelectorAll('section').forEach(section => {
        if (pageYOffset >= section.offsetTop - 100) current = section.getAttribute('id');
    });
    document.querySelectorAll('nav ul li a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) a.classList.add('active');
    });
});

function updateUI() {
    htmlTag.setAttribute('lang', currentLang);
    htmlTag.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    langBtn.textContent = currentLang === 'ar' ? 'English' : 'العربية';
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        el.innerHTML = translations[currentLang][key];
    });
    renderProjects();
}

function renderProjects() {
    const list = document.getElementById('project-list');
    list.innerHTML = '';
    const data = currentLang === 'ar' ? 
        [{ t: "تطبيق متجر إلكتروني", d: "باستخدام Kotlin و Compose", s: "MVVM" }, { t: "إدارة مهام", d: "باستخدام Java و XML", s: "Room DB" }] : 
        [{ t: "E-Commerce App", d: "Kotlin & Compose", s: "MVVM" }, { t: "Task Manager", d: "Java & XML", s: "Room DB" }];
    
    data.forEach(p => {
        list.innerHTML += `<div class="project-card"><h3>${p.t}</h3><p>${p.d}</p><br><small><b>Tech:</b> ${p.s}</small></div>`;
    });
}

// أنيميشن الظهور
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('show'); });
}, { threshold: 0.1 });

function applyAnimations() {
    document.querySelectorAll('section, .project-card, .about-card, .social-card').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

updateUI();
applyAnimations();