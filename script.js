document.addEventListener("DOMContentLoaded", () => {

    // 1. تأثير الكتابة الديناميكي المحترف (Typing Effect)
    const words = ["Software Engineering Student", "Web Developer", "Tech Enthusiat", "Driven Dreamer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingDelay = 150;
    const erasingDelay = 75;
    const newWordDelay = 2000;
    const textSpan = document.getElementById("typing-text");

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            textSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            textSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? erasingDelay : typingDelay;

        if (!isDeleting && charIndex === currentWord.length) {
            delay = newWordDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 500;
        }

        setTimeout(typeEffect, delay);
    }

    // بدء تأثير الكتابة تلقائياً
    if (textSpan) typeEffect();

    // 2. توليد المهارات برمجياً باستخدام الـ DOM ومصفوفة الأجهزة
    const skillsData = [
        { name: "JavaScript", icon: "fa-brands fa-js" },
        { name: "HTML5 & CSS3", icon: "fa-brands fa-html5" },
        { name: "Python", icon: "fa-brands fa-python" },
        { name: "C# Language", icon: "fa-solid fa-code" },
        { name: "ASP.NET Core", icon: "fa-solid fa-layer-group" },
        { name: "SQL Server", icon: "fa-solid fa-database" }
    ];

    const skillsGrid = document.getElementById("skillsGrid");

    skillsData.forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";
        card.innerHTML = `
            <i class="${skill.icon}"></i>
            <h3>${skill.name}</h3>
        `;
        skillsGrid.appendChild(card);
    });

    // 3. التحكم بقائمة الجوال التفاعلية (Responsive Navbar Toggle)
    const menuIcon = document.getElementById("menuIcon");
    const navbar = document.getElementById("navbar");

    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("active");
        // تغيير شكل الأيقونة من قضبان إلى علامة X عند الفتح
        const icon = menuIcon.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });

    // 4. معالجة نموذج التواصل وإظهار التغذية الراجعة
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault(); // منع الصفحة من التحديث التلقائي للمتصفح

        const clientName = document.getElementById("name").value;

        formStatus.style.color = "#E63946";
        formStatus.textContent = `Thank you, ${clientName}! Your message was simulated successfully.`;

        contactForm.reset();

        // إغلاق التنبيه بعد 4 ثوانٍ
        setTimeout(() => { formStatus.textContent = ""; }, 4000);
    });
});