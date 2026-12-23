/* ===================================
   Arie Skipper & Chef - Scripts
   =================================== */

document.addEventListener('DOMContentLoaded', () => {

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Navbar scroll effect ---
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // --- Mobile menu toggle ---
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    const setMenu = (open) => {
        navToggle.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    };

    navToggle.addEventListener('click', () => {
        setMenu(!navMenu.classList.contains('active'));
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    // Close menu when keyboard focus moves out of it
    navMenu.addEventListener('focusout', (e) => {
        if (navMenu.classList.contains('active') && e.relatedTarget &&
            e.relatedTarget !== navToggle && !navMenu.contains(e.relatedTarget)) {
            setMenu(false);
        }
    });

    // --- Language switcher toggle ---
    const langToggle = document.querySelector('.lang-toggle');
    const navLang = document.querySelector('.nav-lang');
    const setLang = (open) => {
        if (!langToggle || !navLang) return;
        navLang.classList.toggle('open', open);
        langToggle.setAttribute('aria-expanded', String(open));
    };
    if (langToggle && navLang) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            setLang(!navLang.classList.contains('open'));
        });
        document.addEventListener('click', () => setLang(false));
        navLang.addEventListener('focusout', (e) => {
            if (e.relatedTarget && !navLang.contains(e.relatedTarget)) setLang(false);
        });
    }

    // --- Escape closes the open menu and returns focus to its button ---
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const panel = document.getElementById('a11yPanel');
        if (panel && panel.classList.contains('open')) {
            document.getElementById('a11yClose').click();
        } else if (navLang && navLang.classList.contains('open')) {
            setLang(false);
            langToggle.focus();
        } else if (navMenu.classList.contains('active')) {
            setMenu(false);
            navToggle.focus();
        }
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = navbar.offsetHeight + 10;
                const position = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: position, behavior: reduceMotion ? 'auto' : 'smooth' });
                // Move keyboard / screen reader focus along with the scroll
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    // --- Scroll animations (Intersection Observer) ---
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation for grid items
                const siblings = entry.target.parentElement.querySelectorAll('[data-animate]');
                const siblingIndex = Array.from(siblings).indexOf(entry.target);
                const delay = siblingIndex * 100;

                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));

    // --- Active nav link on scroll ---
    const sections = document.querySelectorAll('section[id]');

    const highlightNav = () => {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // --- Contact form handling ---
    const contactForm = document.getElementById('contactForm');
    const pageLang = document.documentElement.lang || 'he';

    const formStrings = {
        he: { greeting: 'שלום אריה, אני', phone: 'טלפון', interested: 'מעוניין/ת ב', msg: 'הודעה', success: 'כמעט סיימנו!', redirect: 'ההודעה מוכנה בוואטסאפ. כדי להשלים את הפנייה, לחצו שם על שליחה.', open: 'וואטסאפ לא נפתח? לחצו כאן' },
        en: { greeting: 'Hello Arie, my name is', phone: 'Phone', interested: 'Interested in', msg: 'Message', success: 'Almost done!', redirect: 'Your message is ready in WhatsApp. Press send there to complete your inquiry.', open: 'WhatsApp did not open? Click here' },
        fr: { greeting: 'Bonjour Arie, je suis', phone: 'Téléphone', interested: 'Intéressé(e) par', msg: 'Message', success: 'Presque terminé !', redirect: 'Votre message est prêt dans WhatsApp. Appuyez sur envoyer pour finaliser votre demande.', open: 'WhatsApp ne s\'est pas ouvert ? Cliquez ici' },
        ru: { greeting: 'Здравствуйте Арье, меня зовут', phone: 'Телефон', interested: 'Интересует', msg: 'Сообщение', success: 'Почти готово!', redirect: 'Сообщение подготовлено в WhatsApp. Нажмите там «Отправить», чтобы завершить запрос.', open: 'WhatsApp не открылся? Нажмите здесь' },
        ar: { greeting: 'مرحباً آريه، أنا', phone: 'هاتف', interested: 'مهتم/ة بـ', msg: 'رسالة', success: 'أوشكنا على الانتهاء!', redirect: 'رسالتكم جاهزة في واتساب. اضغطوا هناك على إرسال لإتمام الطلب.', open: 'لم يُفتح واتساب؟ اضغطوا هنا' },
        es: { greeting: 'Hola Arie, mi nombre es', phone: 'Teléfono', interested: 'Interesado/a en', msg: 'Mensaje', success: '¡Casi listo!', redirect: 'Su mensaje está listo en WhatsApp. Pulse enviar allí para completar la consulta.', open: '¿No se abrió WhatsApp? Haga clic aquí' }
    };

    const strings = formStrings[pageLang] || formStrings.he;

    if (contactForm) contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;

        // Build WhatsApp message
        const lines = [`${strings.greeting} ${name}.`, `${strings.phone}: ${phone}`];

        if (service) {
            const serviceOption = document.getElementById('service');
            const serviceText = serviceOption.options[serviceOption.selectedIndex].text;
            lines.push(`${strings.interested}: ${serviceText}`);
        }

        if (message) {
            lines.push(`${strings.msg}: ${message}`);
        }

        const waUrl = `https://wa.me/972585731509?text=${encodeURIComponent(lines.join('\n'))}`;

        // Show next step, with a link in case the new tab was blocked
        const formWrapper = document.querySelector('.contact-form-wrapper');
        formWrapper.innerHTML = `
            <div class="form-success">
                <div class="form-success-icon" aria-hidden="true">&#9989;</div>
                <h3 tabindex="-1">${strings.success}</h3>
                <p>${strings.redirect}</p>
                <p><a href="${waUrl}" target="_blank" rel="noopener">${strings.open}</a></p>
            </div>
        `;
        formWrapper.querySelector('h3').focus();

        // Open WhatsApp
        window.open(waUrl, '_blank');
    });

    // --- Gallery infinite scroll (duplicate items for seamless loop) ---
    const galleryScroll = document.querySelector('.gallery-scroll');
    if (galleryScroll) {
        const items = galleryScroll.innerHTML;
        galleryScroll.innerHTML = items + items;

        // The second half is a visual copy only
        const images = galleryScroll.querySelectorAll('img');
        images.forEach((img, i) => {
            if (i >= images.length / 2) img.alt = '';
        });

        const galleryToggle = document.getElementById('galleryToggle');
        const setGallery = (paused) => {
            galleryScroll.classList.toggle('paused', paused);
            galleryToggle.setAttribute('aria-label', paused ? galleryToggle.dataset.play : galleryToggle.dataset.pause);
            galleryToggle.firstElementChild.textContent = paused ? '\u25B6\uFE0E' : '\u275A\u275A';
        };
        if (galleryToggle) {
            setGallery(reduceMotion);
            galleryToggle.addEventListener('click', () => {
                setGallery(!galleryScroll.classList.contains('paused'));
            });
        }
    }

    // --- Parallax effect on hero (subtle) ---
    const heroBg = document.querySelector('.hero-bg-img');
    if (heroBg && !reduceMotion && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
            }
        });
    }

    // --- Cookie Consent ---
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieDecline = document.getElementById('cookieDecline');

    if (cookieBanner) {
        const cookieConsent = localStorage.getItem('cookieConsent');
        if (!cookieConsent) {
            setTimeout(() => cookieBanner.classList.add('visible'), 1500);
        }

        if (cookieAccept) {
            cookieAccept.addEventListener('click', () => {
                localStorage.setItem('cookieConsent', 'accepted');
                cookieBanner.classList.remove('visible');
            });
        }

        if (cookieDecline) {
            cookieDecline.addEventListener('click', () => {
                localStorage.setItem('cookieConsent', 'declined');
                cookieBanner.classList.remove('visible');
            });
        }
    }

    // --- Accessibility Toolbar ---
    const a11yToggle = document.getElementById('a11yToggle');
    const a11yPanel = document.getElementById('a11yPanel');
    const a11yClose = document.getElementById('a11yClose');

    if (a11yToggle && a11yPanel) {
        a11yToggle.addEventListener('click', () => {
            const open = a11yPanel.classList.toggle('open');
            a11yToggle.setAttribute('aria-expanded', String(open));
            if (open && a11yClose) a11yClose.focus();
        });

        if (a11yClose) {
            a11yClose.addEventListener('click', () => {
                a11yPanel.classList.remove('open');
                a11yToggle.setAttribute('aria-expanded', 'false');
                a11yToggle.focus();
            });
        }

        // Load saved preferences
        const savedA11y = JSON.parse(localStorage.getItem('a11yPrefs') || '{}');
        let currentFontSize = savedA11y.fontSize || 100;
        document.documentElement.style.fontSize = currentFontSize + '%';

        if (savedA11y.highContrast) document.body.classList.add('a11y-high-contrast');
        if (savedA11y.grayscale) document.body.classList.add('a11y-grayscale');
        if (savedA11y.underlineLinks) document.body.classList.add('a11y-underline-links');
        if (savedA11y.readableFont) document.body.classList.add('a11y-readable-font');

        // Update active states
        const updateButtonStates = () => {
            document.querySelectorAll('.a11y-btn[data-action]').forEach(btn => {
                const action = btn.getAttribute('data-action');
                btn.classList.remove('active');
                if (action === 'high-contrast' && savedA11y.highContrast) btn.classList.add('active');
                if (action === 'grayscale' && savedA11y.grayscale) btn.classList.add('active');
                if (action === 'underline-links' && savedA11y.underlineLinks) btn.classList.add('active');
                if (action === 'readable-font' && savedA11y.readableFont) btn.classList.add('active');
                if (btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
            });
        };
        updateButtonStates();

        const savePrefs = () => {
            localStorage.setItem('a11yPrefs', JSON.stringify(savedA11y));
            updateButtonStates();
        };

        document.querySelectorAll('.a11y-btn[data-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-action');

                switch (action) {
                    case 'font-increase':
                        if (currentFontSize < 150) {
                            currentFontSize += 10;
                            document.documentElement.style.fontSize = currentFontSize + '%';
                            savedA11y.fontSize = currentFontSize;
                        }
                        break;
                    case 'font-decrease':
                        if (currentFontSize > 80) {
                            currentFontSize -= 10;
                            document.documentElement.style.fontSize = currentFontSize + '%';
                            savedA11y.fontSize = currentFontSize;
                        }
                        break;
                    case 'high-contrast':
                        document.body.classList.toggle('a11y-high-contrast');
                        savedA11y.highContrast = document.body.classList.contains('a11y-high-contrast');
                        break;
                    case 'grayscale':
                        document.body.classList.toggle('a11y-grayscale');
                        savedA11y.grayscale = document.body.classList.contains('a11y-grayscale');
                        break;
                    case 'underline-links':
                        document.body.classList.toggle('a11y-underline-links');
                        savedA11y.underlineLinks = document.body.classList.contains('a11y-underline-links');
                        break;
                    case 'readable-font':
                        document.body.classList.toggle('a11y-readable-font');
                        savedA11y.readableFont = document.body.classList.contains('a11y-readable-font');
                        break;
                    case 'reset':
                        currentFontSize = 100;
                        document.documentElement.style.fontSize = '100%';
                        document.body.classList.remove('a11y-high-contrast', 'a11y-grayscale', 'a11y-underline-links', 'a11y-readable-font');
                        savedA11y.fontSize = 100;
                        savedA11y.highContrast = false;
                        savedA11y.grayscale = false;
                        savedA11y.underlineLinks = false;
                        savedA11y.readableFont = false;
                        break;
                }
                savePrefs();
            });
        });
    }
});
