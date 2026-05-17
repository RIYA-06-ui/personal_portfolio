/* ==========================================================================
   RIYA PORTFOLIO - MAIN SCRIPT
   Performance-optimized, accessible, and interactive
   ========================================================================== */

(function() {
    'use strict';

    // ----------------------------------------------------------------------
    // 1. SETUP & CONFIGURATION
    // ----------------------------------------------------------------------
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('motion-ready');
    
    // Polyfill for smooth scroll if needed (though modern browsers support it)
    // Caching DOM elements to avoid repeated queries
    const DOM = {
        body: document.body,
        introScreen: document.getElementById('intro-screen'),
        navbar: document.getElementById('navbar'),
        progressBar: document.getElementById('scroll-progress'),
        mobileBtn: document.getElementById('mobile-menu-btn'),
        navLinks: document.getElementById('nav-links'),
        nameEl: document.getElementById('hero-name'),
        subtitles: document.querySelectorAll('.hero-subtitle'),
        projectsGrid: document.getElementById('projects-grid'),
        cloudContainer: document.getElementById('cloud-container'),
        skillCloud: document.getElementById('skill-cloud'),
        contactForm: document.getElementById('contact-form'),
        backToTop: document.getElementById('back-to-top')
    };

    prepareMotionElements();

    // ----------------------------------------------------------------------
    // 2. CINEMATIC INTRO LOADER
    // ----------------------------------------------------------------------
    function completeIntro() {
        if (DOM.introScreen) {
            DOM.introScreen.remove();
        }
        DOM.body.classList.remove('intro-active');
        window.dispatchEvent(new CustomEvent('portfolio:intro-complete'));
    }

    if (DOM.introScreen) {
        if (prefersReducedMotion) {
            setTimeout(() => {
                DOM.introScreen.classList.add('reduced-out');
                setTimeout(completeIntro, 300);
            }, 500);
        } else {
            requestAnimationFrame(() => {
                DOM.introScreen.classList.add('intro-enter');
            });

            setTimeout(() => DOM.introScreen.classList.add('draw'), 1240);
            setTimeout(() => DOM.introScreen.classList.add('loader-in'), 1840);

            setTimeout(() => {
                DOM.introScreen.classList.add('loader-out');
                setTimeout(() => DOM.introScreen.classList.add('illustration-out'), 100);
                setTimeout(() => DOM.introScreen.classList.add('name-exit'), 200);
                setTimeout(() => DOM.introScreen.classList.add('curtain-out'), 300);
                setTimeout(completeIntro, 900);
            }, 3000);
        }
    } else {
        DOM.body.classList.remove('intro-active');
        requestAnimationFrame(() => {
            window.dispatchEvent(new CustomEvent('portfolio:intro-complete'));
        });
    }

    // ----------------------------------------------------------------------
    // 3. ANIMATION PREPARATION & STAGGERING
    // ----------------------------------------------------------------------
    function prepareMotionElements() {
        const loadSelectors = [
            '#navbar', '#navbar .logo', '#navbar .mobile-menu-btn', '#navbar .nav-links li',
            '#hero .hero-label', '#hero .hero-title', '#hero .hero-subtitle-wrapper',
            '#hero .hero-ctas .btn', '#hero .scroll-cue'
        ];

        const scrollSelectors = [
            '#about .section-title', '#about .about-bio', '#about .stat-card',
            '#skills .section-title', '#skills .cloud-container',
            '#projects .projects-kicker', '#projects .section-title', '#projects .projects-intro',
            '#achievements .section-title', '#achievements .timeline-item',
            '#contact .section-title', '#contact .contact-subtitle', '#contact .form-group',
            '#contact .btn-submit', '#contact .social-btn',
            'footer .footer-text', 'footer .footer-links a', 'footer .back-to-top'
        ];

        document.querySelectorAll(loadSelectors.join(',')).forEach(el => el.classList.add('load-reveal'));
        document.querySelectorAll('#navbar .logo, #navbar .nav-links li').forEach(el => el.classList.add('reveal-left'));
        document.querySelectorAll('#hero .hero-ctas .btn, #about .stat-card, #contact .social-btn').forEach(el => el.classList.add('reveal-scale'));
        document.querySelectorAll(scrollSelectors.join(',')).forEach(el => el.classList.add('scroll-reveal'));
        
        // Cleanup existing fade-ups
        document.querySelectorAll('#about > .fade-up, #skills .fade-up, #projects > .fade-up, #achievements > .fade-up, #contact > .fade-up').forEach((el) => {
            el.classList.remove('fade-up');
        });

        document.querySelectorAll('.about-bio p, .contact-subtitle').forEach(el => el.classList.add('split-child'));
    }

    function staggerReveal(elements, baseDelay = 100, step = 120) {
        elements.forEach((el, index) => {
            el.style.setProperty('--reveal-delay', `${baseDelay + index * step}ms`);
            requestAnimationFrame(() => el.classList.add('visible'));
        });
    }

    function runInitialLoadSequence() {
        if (prefersReducedMotion) {
            document.querySelectorAll('.load-reveal, .scroll-reveal, .fade-up, .split-child').forEach((el) => {
                el.classList.add('visible');
            });
            startHeroTypewriter();
            startSubtitleRotation();
            return;
        }

        const navSequence = document.querySelectorAll('#navbar, #navbar .logo, #navbar .mobile-menu-btn, #navbar .nav-links li');
        const heroSequence = document.querySelectorAll('#hero .hero-label, #hero .hero-title, #hero .hero-subtitle-wrapper, #hero .hero-ctas .btn, #hero .scroll-cue');

        staggerReveal(navSequence, 80, 105);
        staggerReveal(heroSequence, 420, 125);

        setTimeout(startHeroTypewriter, 620);
        setTimeout(startSubtitleRotation, 1400);
    }

    window.addEventListener('portfolio:intro-complete', runInitialLoadSequence, { once: true });

    // ----------------------------------------------------------------------
    // 4. CUSTOM CURSOR
    // ----------------------------------------------------------------------
    const cursorDot = document.getElementById('cursor-dot');
    const cursorTrail = document.getElementById('cursor-trail');
    
    if (window.innerWidth > 768 && !prefersReducedMotion) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let trailX = mouseX;
        let trailY = mouseY;
        let isCursorActive = false;
        
        // Passive listener for performance
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!isCursorActive) {
                isCursorActive = true;
                cursorDot.style.opacity = 1;
                cursorTrail.style.opacity = 1;
            }
            // Dot moves instantly
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        }, { passive: true });

        // Request animation frame for smooth trailing
        function animateTrail() {
            if (isCursorActive) {
                const dx = mouseX - trailX;
                const dy = mouseY - trailY;
                trailX += dx * 0.15;
                trailY += dy * 0.15;
                cursorTrail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
            }
            requestAnimationFrame(animateTrail);
        }
        animateTrail();

        // Bind hover effects (delegated approach)
        document.body.addEventListener('mouseover', (e) => {
            const target = e.target.closest('.hover-target, a, button, input, textarea');
            if (target) {
                DOM.body.classList.add('hovering');
                if (target.closest('.project-card')) {
                    DOM.body.classList.add('hovering-project');
                }
            }
        }, { passive: true });

        document.body.addEventListener('mouseout', (e) => {
            const target = e.target.closest('.hover-target, a, button, input, textarea');
            if (target) {
                DOM.body.classList.remove('hovering');
                DOM.body.classList.remove('hovering-project');
            }
        }, { passive: true });
    }

    // ----------------------------------------------------------------------
    // 5. SCROLL PROGRESS & NAVBAR
    // ----------------------------------------------------------------------
    let ticking = false;
    
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateScrollState();
                ticking = false;
            });
            ticking = true;
        }
    }

    function updateScrollState() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        DOM.progressBar.style.width = `${scrolled}%`;
        DOM.progressBar.setAttribute('aria-valuenow', Math.round(scrolled));

        if (winScroll > 50) {
            DOM.navbar.style.background = 'rgba(255, 249, 241, 0.95)';
            DOM.navbar.style.boxShadow = '0 8px 30px rgba(255, 122, 26, 0.14)';
        } else {
            DOM.navbar.style.background = 'rgba(255, 249, 241, 0.78)';
            DOM.navbar.style.boxShadow = 'none';
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // ----------------------------------------------------------------------
    // 6. MOBILE MENU (Accessible)
    // ----------------------------------------------------------------------
    if (DOM.mobileBtn && DOM.navLinks) {
        DOM.mobileBtn.addEventListener('click', () => {
            const isExpanded = DOM.navLinks.classList.contains('active');
            DOM.navLinks.classList.toggle('active');
            DOM.mobileBtn.innerText = isExpanded ? '☰' : '✕';
            DOM.mobileBtn.setAttribute('aria-expanded', !isExpanded);
        });

        document.querySelectorAll('.nav-link').forEach(item => {
            item.addEventListener('click', () => {
                DOM.navLinks.classList.remove('active');
                DOM.mobileBtn.innerText = '☰';
                DOM.mobileBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ----------------------------------------------------------------------
    // 7. HERO INTERACTIONS
    // ----------------------------------------------------------------------
    let heroTypingStarted = false;
    function startHeroTypewriter() {
        if (heroTypingStarted || !DOM.nameEl) return;
        heroTypingStarted = true;
        const nameStr = "RIYA";
        let charIndex = 0;
        DOM.nameEl.textContent = '';

        if (prefersReducedMotion) {
            DOM.nameEl.textContent = nameStr;
            DOM.nameEl.classList.add('glow');
            return;
        }

        const typeInterval = setInterval(() => {
            DOM.nameEl.textContent += nameStr[charIndex];
            charIndex++;
            if (charIndex === nameStr.length) {
                clearInterval(typeInterval);
                setTimeout(() => DOM.nameEl.classList.add('glow'), 500);
            }
        }, 250);
    }

    let subtitleRotationStarted = false;
    let currentSubtitle = 0;
    function startSubtitleRotation() {
        if (subtitleRotationStarted || prefersReducedMotion || !DOM.subtitles.length) return;
        subtitleRotationStarted = true;

        setInterval(() => {
            DOM.subtitles[currentSubtitle].classList.remove('active');
            DOM.subtitles[currentSubtitle].classList.add('exit');
            
            setTimeout(() => {
                DOM.subtitles[currentSubtitle].classList.remove('exit');
                currentSubtitle = (currentSubtitle + 1) % DOM.subtitles.length;
                DOM.subtitles[currentSubtitle].classList.add('active');
            }, 500);
        }, 3000);
    }

    // ----------------------------------------------------------------------
    // 8. INTERSECTION OBSERVER (Animations & Counters)
    // ----------------------------------------------------------------------
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 4);
            obj.innerHTML = Math.floor(easeOut * (end - start) + start) + (end > 10 ? '+' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    const revealElement = (el) => {
        if (el.dataset.revealed === 'true') return;
        el.dataset.revealed = 'true';
        el.classList.add('visible');
        
        // Remove will-change after animation to free memory
        setTimeout(() => { el.style.willChange = 'auto'; }, 1000);

        const numEl = el.querySelector('.stat-num');
        if (numEl && numEl.getAttribute('data-val') && !numEl.classList.contains('counted')) {
            const target = parseInt(numEl.getAttribute('data-val'), 10);
            if (!prefersReducedMotion) {
                animateValue(numEl, 0, target, 2000);
            } else {
                numEl.innerHTML = target + (target > 10 ? '+' : '');
            }
            numEl.classList.add('counted');
        }
    };

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const group = entry.target.closest('section, footer');
                    const siblings = group
                        ? Array.from(group.querySelectorAll('.scroll-reveal')).filter(el => !el.classList.contains('visible'))
                        : [entry.target];
                    const startIndex = Math.max(siblings.indexOf(entry.target), 0);

                    entry.target.style.setProperty('--reveal-delay', `${100 + startIndex * 110}ms`);
                    revealElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

        document.querySelectorAll('.scroll-reveal, .fade-up').forEach(el => observer.observe(el));
    } else {
        document.querySelectorAll('.scroll-reveal, .fade-up').forEach(revealElement);
    }

    // ----------------------------------------------------------------------
    // 9. 3D ROTATING SKILL CLOUD
    // ----------------------------------------------------------------------
    if (DOM.cloudContainer && DOM.skillCloud && !prefersReducedMotion) {
        const skillTexts = [
            'React', 'Python', 'JavaScript', 'HTML/CSS', 'AI/ML', 
            'Reinforcement Learning', 'Health Tech', 'Legal Tech', 
            'FinTech', 'EdTech', 'Sound Detection', 'NLP', 
            'UI Design', 'Hackathons'
        ];

        const tags = [];
        const radius = window.innerWidth < 768 ? 130 : 220;

        skillTexts.forEach((text, i) => {
            const phi = Math.acos(-1 + (2 * i) / skillTexts.length);
            const theta = Math.sqrt(skillTexts.length * Math.PI) * phi;
            
            const x = radius * Math.cos(theta) * Math.sin(phi);
            const y = radius * Math.sin(theta) * Math.sin(phi);
            const z = radius * Math.cos(phi);
            
            const el = document.createElement('div');
            el.className = `skill-tag ${i % 2 === 0 ? 'tag-teal' : 'tag-violet'}`;
            el.innerText = text;
            DOM.skillCloud.appendChild(el);
            
            tags.push({ el, x, y, z });
        });

        let angleX = 0.003;
        let angleY = 0.003;
        let isCloudHovered = false;

        DOM.cloudContainer.addEventListener('mouseenter', () => isCloudHovered = true, { passive: true });
        DOM.cloudContainer.addEventListener('mouseleave', () => isCloudHovered = false, { passive: true });

        function rotateCloud() {
            const ax = isCloudHovered ? angleX * 0.2 : angleX;
            const ay = isCloudHovered ? angleY * 0.2 : angleY;
            
            const sinX = Math.sin(ax);
            const cosX = Math.cos(ax);
            const sinY = Math.sin(ay);
            const cosY = Math.cos(ay);

            tags.forEach(tag => {
                let y1 = tag.y * cosX - tag.z * sinX;
                let z1 = tag.z * cosX + tag.y * sinX;
                let x2 = tag.x * cosY + z1 * sinY;
                let z2 = z1 * cosY - tag.x * sinY;
                
                tag.x = x2; tag.y = y1; tag.z = z2;
                
                const scale = (radius * 2 + tag.z) / (radius * 2);
                const alpha = (tag.z + radius) / (radius * 2); 
                
                tag.el.style.transform = `translate3d(${tag.x}px, ${tag.y}px, 0) scale(${scale})`;
                tag.el.style.opacity = Math.max(0.2, alpha + 0.2);
                tag.el.style.zIndex = Math.round(tag.z + radius);
            });
            requestAnimationFrame(rotateCloud);
        }
        rotateCloud();
    }

    // ----------------------------------------------------------------------
    // 10. PROJECTS RENDERING
    // ----------------------------------------------------------------------
    if (DOM.projectsGrid) {
        const projectLogoMarks = {
            health: `<svg viewBox="0 0 120 120" aria-hidden="true"><path fill="rgba(107,127,76,0.13)" d="M60 12c23 0 42 18 42 41 0 31-42 55-42 55S18 84 18 53c0-23 19-41 42-41Z"/><path fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M36 62h15l8-22 11 42 8-20h15"/><circle cx="60" cy="57" r="43" fill="none" stroke="#6B7F4C" stroke-width="4"/></svg>`,
            vault: `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="24" y="27" width="72" height="66" rx="14" fill="rgba(107,127,76,0.12)" stroke="currentColor" stroke-width="5"/><path d="M43 52h34M43 66h22" stroke="#6B7F4C" stroke-width="6" stroke-linecap="round"/><path d="M48 27v-7h24v7" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="79" cy="76" r="7" fill="#8A9B6C"/></svg>`,
            legal: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 18v82M33 34h54" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M36 34 21 68h30L36 34ZM84 34 69 68h30L84 34Z" fill="rgba(107,127,76,0.14)" stroke="#6B7F4C" stroke-width="5" stroke-linejoin="round"/><path d="M44 100h32" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>`,
            finance: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M24 86h72" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><rect x="31" y="56" width="12" height="30" rx="4" fill="#8A9B6C"/><rect x="54" y="39" width="12" height="47" rx="4" fill="#6B7F4C"/><rect x="77" y="26" width="12" height="60" rx="4" fill="#3F4B2D"/><path d="M25 42c13 3 21-2 31-13 9 10 20 12 38 2" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
            campus: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M22 46 60 24l38 22-38 22-38-22Z" fill="rgba(107,127,76,0.14)" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M38 57v22c11 9 33 9 44 0V57" fill="none" stroke="#6B7F4C" stroke-width="5" stroke-linejoin="round"/><path d="M98 46v27" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="80" r="5" fill="#8A9B6C"/></svg>`,
            creative: `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M35 88c19 0 51-20 51-45 0-11-8-20-19-20-28 0-25 41-50 55 5 7 11 10 18 10Z" fill="rgba(107,127,76,0.14)" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M42 75c11-14 23-28 43-33" fill="none" stroke="#6B7F4C" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="87" r="8" fill="#8A9B6C"/></svg>`
        };

        const projectsData = [
            { name: "Arogyaai", desc: "AI-powered health assistant leveraging machine learning for intelligent medical guidance and triage.", impact: "500+ users | 42% faster triage", tags: ["Health Tech", "AI", "React"], link: "https://github.com/RIYA-06-ui/Arogyaai", logo: "health" },
            { name: "MedVault", desc: "Family health record vault designed for maximum clarity, robust security, and HIPAA compliance.", impact: "10k+ records | Zero downtime", tags: ["Records", "Node", "UX"], link: "https://github.com/RIYA-06-ui/MedVault", logo: "vault" },
            { name: "Legal Pro", desc: "Digital legal workflow automation for organizing cases, predicting outcomes, and document retrieval.", impact: "3x faster retrieval", tags: ["Legal", "Dashboards"], link: "https://github.com/RIYA-06-ui/LegalPro", logo: "legal" },
            { name: "Finance Flow", desc: "Smart budgeting interface with calm, readable financial views and predictive spending analysis.", impact: "99% prediction accuracy", tags: ["FinTech", "Next.js"], link: "https://github.com/RIYA-06-ui/FinanceFlow", logo: "finance" },
            { name: "Campus Connect", desc: "Highly scalable student community and event platform optimized for mobile campus life.", impact: "2,000+ active students", tags: ["EdTech", "MERN"], link: "https://github.com/RIYA-06-ui/CampusConnect", logo: "campus" },
            { name: "Snapcut AI", desc: "AI-assisted media cutting tool utilizing OpenCV to identify highlights for faster creative edits.", impact: "Reduced editing by 60%", tags: ["Creative", "OpenCV"], link: "https://github.com/RIYA-06-ui/Snapcut-AI", logo: "creative" }
        ];

        const projectObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    if (card.dataset.revealed !== 'true') {
                        card.dataset.revealed = 'true';
                        card.classList.add('is-visible');
                        setTimeout(() => { card.style.willChange = 'auto'; }, 850);
                    }
                    projectObserver.unobserve(card);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -100px 0px' }) : null;

        DOM.projectsGrid.innerHTML = '';
        projectsData.forEach((project, index) => {
            const card = document.createElement('article');
            card.className = 'project-card hover-target';
            card.dataset.index = index;
            card.style.setProperty('--reveal-delay', `${120 + index * 160}ms`);
            
            card.innerHTML = `
                <div class="project-visual">
                    <div class="project-logo">${projectLogoMarks[project.logo]}</div>
                    <div class="project-overlay">
                        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="view-project hover-target" aria-label="View ${project.name} on GitHub">View Project</a>
                    </div>
                </div>
                <div class="project-info">
                    <h3 class="project-title font-heading">${project.name}</h3>
                    <p class="project-description">${project.desc}</p>
                    <div class="project-impact" style="font-size: 0.85rem; color: var(--accent-violet); font-weight: 600; margin-bottom: 1rem; letter-spacing: 0.5px;">${project.impact}</div>
                    <div class="project-tags" role="list">${project.tags.map(tag => `<span role="listitem">${tag}</span>`).join('')}</div>
                </div>
            `;
            DOM.projectsGrid.appendChild(card);
            
            if (projectObserver) {
                setTimeout(() => projectObserver.observe(card), 50);
            } else {
                card.dataset.revealed = 'true';
                card.classList.add('is-visible');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 11. FORM HANDLING & VALIDATION
    // ----------------------------------------------------------------------
    if (DOM.contactForm) {
        const btn = DOM.contactForm.querySelector('.btn-submit');
        const successMsg = document.getElementById('success-msg');
        const errorAlert = document.getElementById('form-error-alert');

        DOM.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            let isValid = true;
            errorAlert.classList.remove('show');

            // Basic Client-Side Validation
            ['name', 'email', 'message'].forEach(id => {
                const input = document.getElementById(id);
                const errorSpan = document.getElementById(`${id}-error`);
                if (!input.value.trim()) {
                    isValid = false;
                    errorSpan.textContent = 'This field is required.';
                    input.setAttribute('aria-invalid', 'true');
                } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
                    isValid = false;
                    errorSpan.textContent = 'Please enter a valid email address.';
                    input.setAttribute('aria-invalid', 'true');
                } else {
                    errorSpan.textContent = '';
                    input.setAttribute('aria-invalid', 'false');
                }
            });

            if (!isValid) {
                errorAlert.textContent = "Please fix the errors above before submitting.";
                errorAlert.classList.add('show');
                return;
            }

            // Disable button and show loading
            btn.disabled = true;
            btn.classList.add('loading');
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            try {
                // Using Formspree (or equivalent form processor)
                const response = await fetch('https://formspree.io/f/mnjrqqdz', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    successMsg.classList.add('show');
                    DOM.contactForm.reset();
                    // Focus on success message for screen readers
                    successMsg.setAttribute('tabindex', '-1');
                    successMsg.focus();
                    
                    setTimeout(() => {
                        successMsg.classList.remove('show');
                    }, 5000);
                } else {
                    throw new Error('Network response was not ok');
                }
            } catch (err) {
                console.error('Form submission error:', err);
                errorAlert.textContent = 'Sorry, there was a problem sending your message. Please try again or email directly.';
                errorAlert.classList.add('show');
            } finally {
                btn.disabled = false;
                btn.classList.remove('loading');
            }
        });

        // Clear error on input
        DOM.contactForm.addEventListener('input', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                const errorSpan = document.getElementById(`${e.target.id}-error`);
                if (errorSpan) {
                    errorSpan.textContent = '';
                    e.target.setAttribute('aria-invalid', 'false');
                }
                errorAlert.classList.remove('show');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 12. BACK TO TOP
    // ----------------------------------------------------------------------
    if (DOM.backToTop) {
        DOM.backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

})();