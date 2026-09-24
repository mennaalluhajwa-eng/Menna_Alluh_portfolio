document.addEventListener('DOMContentLoaded', () => {

    /* ================= 1. Custom Cursor ================= */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate(
                { left: `${posX}px`, top: `${posY}px` },
                { duration: 500, fill: "forwards" }
            );
        });

        // Hover Effect for Cursor
        const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .service-card, .skill-card, .royal-arch-frame');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hovering'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hovering'));
        });
    }

    /* ================= 2. Scroll Progress & Sticky Navbar ================= */
    const progressBar = document.getElementById('progressBar');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        
        if (progressBar) {
            progressBar.style.width = scrolled + "%";
        }
        
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    /* ================= 3. ScrollSpy (Active Nav Link on Scroll) ================= */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // يحدد النطاق الزمني المنتصف في الشاشة
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));

    /* ================= 4. Royal Frame Pop-Out Effect ================= */
    const royalFrame = document.getElementById('royalFrame');
    if (royalFrame) {
        royalFrame.addEventListener('click', (e) => {
            // تجاهل الضغط لو الضغطة كانت على أيقونات السوشيال ميديا
            if (e.target.closest('.social-icons')) return;
            
            royalFrame.classList.toggle('pop-out-active');
        });
    }

    /* ================= 5. Mobile Hamburger Menu Toggle ================= */
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');

    if (hamburger && navLinksContainer) {
        hamburger.addEventListener('click', () => {
            navLinksContainer.classList.toggle('mobile-open');
        });

        // غلق القائمة بعد اختيار أي قسم
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('mobile-open');
            });
        });
    }

    /* ================= 6. Contact Form Submission Handling ================= */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('senderName').value;
            const email = document.getElementById('senderEmail').value;
            
            // رسالة تاكيد تفاعلية (يمكن ربطها بـ EmailJS مستقبلاً)
            alert(`Thank you, ${name}! Your strategic move has been dispatched. I will reply to ${email} shortly.`);
            
            contactForm.reset();
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
    Grandmaster Victorian Audio System (Refined & Minimal)
    Directory: sounds/
    ========================================================= */

    // 1. تحميل أصوات النقرة والانتصار فقط
    const captureSound = new Audio('sounds/capture.mp3');
    const CheckmateheckmateSound = new Audio('sounds/checkmate.mp3');

    captureSound.volume = 0.4;       // صوت النقرة الخشبية الحادة
    checkmateSound.volume = 0.85;    // صوت Clyde الفخم

    // 2. تشغيل صوت النقرة للأزرار والروابط الرئيسية فقط
    const mainActionElements = document.querySelectorAll('.btn-primary, .nav-links a, .social-icons a');
    
    mainActionElements.forEach(element => {
        element.addEventListener('click', () => {
            const soundClone = captureSound.cloneNode();
            soundClone.volume = captureSound.volume;
            soundClone.play().catch(() => {});
        });
    });

    // 3. تشغيل صوت Checkmate فور إرسال نموذج التواصل
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // تشغيل صوت Checkmate
            checkmateSound.play().catch(() => {});
            
            const nameInput = document.getElementById('senderName');
            const senderName = nameInput ? nameInput.value : '';
            
            setTimeout(() => {
                alert(`Checkmate! ♔ Thank you ${senderName}, your strategic move has been dispatched.`);
                contactForm.reset();
            }, 600);
        });
    }

});