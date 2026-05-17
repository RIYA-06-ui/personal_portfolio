const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.documentElement.classList.add('motion-ready');
        prepareMotionElements();

        // 0. Cinematic Intro Loader
        const introScreen = document.getElementById('intro-screen');

        function completeIntro() {
            introScreen?.remove();
            document.body.classList.remove('intro-active');
            window.dispatchEvent(new CustomEvent('portfolio:intro-complete'));
        }

        if (introScreen) {
            if (prefersReducedMotion) {
                setTimeout(() => {
                    introScreen.classList.add('reduced-out');
                    setTimeout(completeIntro, 500);
                }, 900);
            } else {
                requestAnimationFrame(() => {
                    introScreen.classList.add('intro-enter');
                });

                setTimeout(() => introScreen.classList.add('draw'), 1240);
                setTimeout(() => introScreen.classList.add('loader-in'), 1840);

                setTimeout(() => {
                    introScreen.classList.add('loader-out');

                    setTimeout(() => {
                        introScreen.classList.add('illustration-out');
                    }, 100);

                    setTimeout(() => {
                        introScreen.classList.add('name-exit');
                    }, 200);

                    setTimeout(() => {
                        introScreen.classList.add('curtain-out');
                    }, 300);

                    setTimeout(() => {
                        completeIntro();
                    }, 900);
                }, 3000);
            }
        } else {
            document.body.classList.remove('intro-active');
            requestAnimationFrame(() => {
                window.dispatchEvent(new CustomEvent('portfolio:intro-complete'));
            });
        }

        function prepareMotionElements() {
            const loadSelectors = [
                '#navbar',
                '#navbar .logo',
                '#navbar .mobile-menu-btn',
                '#navbar .nav-links li',
                '#hero .hero-label',
                '#hero .hero-title',
                '#hero .hero-subtitle-wrapper',
                '#hero .hero-ctas .btn',
                '#hero .scroll-cue'
            ];

            const scrollSelectors = [
                '#about .section-title',
                '#about .about-bio',
                '#about .stat-card',
                '#skills .section-title',
                '#skills .cloud-container',
                '#projects .projects-kicker',
                '#projects .section-title',
                '#projects .projects-intro',
                '#achievements .section-title',
                '#achievements .timeline-item',
                '#contact .section-title',
                '#contact .contact-subtitle',
                '#contact .form-group',
                '#contact .btn-submit',
                '#contact .social-btn',
                'footer .footer-text',
                'footer .footer-links a',
                'footer .back-to-top'
            ];

            // The loader covers the page, so we can prepare hidden states here without a flash.
            document.querySelectorAll(loadSelectors.join(',')).forEach((el) => {
                el.classList.add('load-reveal');
            });

            document.querySelectorAll('#navbar .logo, #navbar .nav-links li').forEach((el) => {
                el.classList.add('reveal-left');
            });

            document.querySelectorAll('#hero .hero-ctas .btn, #about .stat-card, #contact .social-btn').forEach((el) => {
                el.classList.add('reveal-scale');
            });

            document.querySelectorAll(scrollSelectors.join(',')).forEach((el) => {
                el.classList.add('scroll-reveal');
            });

            document.querySelectorAll('#about > .fade-up, #skills .fade-up, #projects > .fade-up, #achievements > .fade-up, #contact > .fade-up').forEach((el) => {
                el.classList.remove('fade-up');
            });

            document.querySelectorAll('.about-bio p, .contact-subtitle').forEach((el) => {
                el.classList.add('split-child');
            });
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

            // Let the title arrive before typing starts; it makes the hero feel intentional instead of busy.
            setTimeout(startHeroTypewriter, 620);
            setTimeout(startSubtitleRotation, 1400);
        }

        // 1. Custom Cursor
        const cursorDot = document.getElementById('cursor-dot');
        const cursorTrail = document.getElementById('cursor-trail');
        
        if (window.innerWidth > 768) {
            let mouseX = 0, mouseY = 0;
            let trailX = 0, trailY = 0;
            
            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            });

            function animateTrail() {
                const dx = mouseX - trailX;
                const dy = mouseY - trailY;
                trailX += dx * 0.15;
                trailY += dy * 0.15;
                cursorTrail.style.left = `${trailX}px`;
                cursorTrail.style.top = `${trailY}px`;
                requestAnimationFrame(animateTrail);
            }
            animateTrail();

            // Hover effects
            const hoverTargets = document.querySelectorAll('.hover-target, a, button');
            hoverTargets.forEach(target => {
                target.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
                target.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
            });
        }

        // 2. Scroll Progress & Navbar styling
        const progressBar = document.getElementById('scroll-progress');
        const navbar = document.getElementById('navbar');
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';

            if (winScroll > 50) {
                navbar.style.background = 'rgba(255, 249, 241, 0.92)';
                navbar.style.boxShadow = '0 8px 30px rgba(255, 122, 26, 0.14)';
            } else {
                navbar.style.background = 'rgba(255, 249, 241, 0.78)';
                navbar.style.boxShadow = 'none';
            }
        });

        // 3. Mobile Menu
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const navLinks = document.getElementById('nav-links');
        const navItems = document.querySelectorAll('.nav-link');

        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.innerText = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.innerText = '☰';
            });
        });

        // 4. Hero Typewriter Effect
        const nameEl = document.getElementById('hero-name');
        const nameStr = "RIYA";
        let charIndex = 0;
        let heroTypingStarted = false;

        function startHeroTypewriter() {
            if (heroTypingStarted || !nameEl) return;
            heroTypingStarted = true;
            nameEl.textContent = '';
            charIndex = 0;

            const typeInterval = setInterval(() => {
                nameEl.textContent += nameStr[charIndex];
                charIndex++;
                if (charIndex === nameStr.length) {
                    clearInterval(typeInterval);
                    setTimeout(() => {
                        nameEl.classList.add('glow');
                    }, 500);
                }
            }, prefersReducedMotion ? 0 : 250);
        }

        // Subtitle Rotation
        const subtitles = document.querySelectorAll('.hero-subtitle');
        let currentSubtitle = 0;
        let subtitleRotationStarted = false;

        function startSubtitleRotation() {
            if (subtitleRotationStarted || prefersReducedMotion || !subtitles.length) return;
            subtitleRotationStarted = true;

            setInterval(() => {
            subtitles[currentSubtitle].classList.remove('active');
            subtitles[currentSubtitle].classList.add('exit');
            
            setTimeout(() => {
                subtitles[currentSubtitle].classList.remove('exit');
                currentSubtitle = (currentSubtitle + 1) % subtitles.length;
                subtitles[currentSubtitle].classList.add('active');
            }, 500);
            }, 3000);
        }

        // 5. Intersection Observer for Animations & Stats
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealElement = (el) => {
            if (el.dataset.revealed === 'true') return;
            el.dataset.revealed = 'true';
            el.classList.add('visible');
            
            // Trigger number counter if stat card
            const numEl = el.querySelector('.stat-num');
            if (numEl && numEl.getAttribute('data-val') && !numEl.classList.contains('counted')) {
                const target = parseInt(numEl.getAttribute('data-val'));
                animateValue(numEl, 0, target, 2000);
                numEl.classList.add('counted');
            }
        };

        window.addEventListener('portfolio:intro-complete', runInitialLoadSequence, { once: true });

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
            }, observerOptions);

            document.querySelectorAll('.scroll-reveal, .fade-up').forEach(el => observer.observe(el));
        } else {
            document.querySelectorAll('.scroll-reveal, .fade-up').forEach(revealElement);
        }

        setTimeout(() => {
            document.querySelectorAll('#projects .scroll-reveal:not(.visible), #projects .fade-up:not(.visible)').forEach(revealElement);
        }, 1200);

        function animateValue(obj, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                // easeOutQuart
                const easeOut = 1 - Math.pow(1 - progress, 4);
                obj.innerHTML = Math.floor(easeOut * (end - start) + start) + (end > 10 ? '+' : '');
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }

        // 6. 3D Rotating Tag Cloud
        const skillTexts = [
            'React', 'Python', 'JavaScript', 'HTML/CSS', 'AI/ML', 
            'Reinforcement Learning', 'Health Tech', 'Legal Tech', 
            'FinTech', 'EdTech', 'Sound Detection', 'NLP', 
            'UI Design', 'Hackathons'
        ];

        const cloudEl = document.getElementById('skill-cloud');
        const cloudContainer = document.getElementById('cloud-container');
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
            cloudEl.appendChild(el);
            
            tags.push({ el, x, y, z });
        });

        let angleX = 0.003;
        let angleY = 0.003;
        let isCloudHovered = false;

        cloudContainer.addEventListener('mouseenter', () => isCloudHovered = true);
        cloudContainer.addEventListener('mouseleave', () => isCloudHovered = false);

        function rotateCloud() {
            const ax = isCloudHovered ? angleX * 0.2 : angleX;
            const ay = isCloudHovered ? angleY * 0.2 : angleY;
            
            const sinX = Math.sin(ax);
            const cosX = Math.cos(ax);
            const sinY = Math.sin(ay);
            const cosY = Math.cos(ay);

            tags.forEach(tag => {
                // Rotate X
                let y1 = tag.y * cosX - tag.z * sinX;
                let z1 = tag.z * cosX + tag.y * sinX;
                
                // Rotate Y
                let x2 = tag.x * cosY + z1 * sinY;
                let z2 = z1 * cosY - tag.x * sinY;
                
                tag.x = x2;
                tag.y = y1;
                tag.z = z2;
                
                const scale = (radius * 2 + tag.z) / (radius * 2);
                const alpha = (tag.z + radius) / (radius * 2); 
                
                tag.el.style.transform = `translate3d(${tag.x}px, ${tag.y}px, 0) scale(${scale})`;
                tag.el.style.opacity = Math.max(0.2, alpha + 0.2);
                tag.el.style.zIndex = Math.round(tag.z + radius);
            });
            
            requestAnimationFrame(rotateCloud);
        }
        rotateCloud();

        // 7. Projects Data & Rendering
        const projectLogoMarks = {
            health: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path fill="rgba(107,127,76,0.13)" d="M60 12c23 0 42 18 42 41 0 31-42 55-42 55S18 84 18 53c0-23 19-41 42-41Z"/>
                    <path fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" d="M36 62h15l8-22 11 42 8-20h15"/>
                    <circle cx="60" cy="57" r="43" fill="none" stroke="#6B7F4C" stroke-width="4"/>
                </svg>`,
            vault: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <rect x="24" y="27" width="72" height="66" rx="14" fill="rgba(107,127,76,0.12)" stroke="currentColor" stroke-width="5"/>
                    <path d="M43 52h34M43 66h22" stroke="#6B7F4C" stroke-width="6" stroke-linecap="round"/>
                    <path d="M48 27v-7h24v7" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="79" cy="76" r="7" fill="#8A9B6C"/>
                </svg>`,
            legal: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path d="M60 18v82M33 34h54" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
                    <path d="M36 34 21 68h30L36 34ZM84 34 69 68h30L84 34Z" fill="rgba(107,127,76,0.14)" stroke="#6B7F4C" stroke-width="5" stroke-linejoin="round"/>
                    <path d="M44 100h32" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
                </svg>`,
            finance: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path d="M24 86h72" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
                    <rect x="31" y="56" width="12" height="30" rx="4" fill="#8A9B6C"/>
                    <rect x="54" y="39" width="12" height="47" rx="4" fill="#6B7F4C"/>
                    <rect x="77" y="26" width="12" height="60" rx="4" fill="#3F4B2D"/>
                    <path d="M25 42c13 3 21-2 31-13 9 10 20 12 38 2" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
                </svg>`,
            campus: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path d="M22 46 60 24l38 22-38 22-38-22Z" fill="rgba(107,127,76,0.14)" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
                    <path d="M38 57v22c11 9 33 9 44 0V57" fill="none" stroke="#6B7F4C" stroke-width="5" stroke-linejoin="round"/>
                    <path d="M98 46v27" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="98" cy="80" r="5" fill="#8A9B6C"/>
                </svg>`,
            creative: `
                <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path d="M35 88c19 0 51-20 51-45 0-11-8-20-19-20-28 0-25 41-50 55 5 7 11 10 18 10Z" fill="rgba(107,127,76,0.14)" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>
                    <path d="M42 75c11-14 23-28 43-33" fill="none" stroke="#6B7F4C" stroke-width="5" stroke-linecap="round"/>
                    <circle cx="32" cy="87" r="8" fill="#8A9B6C"/>
                </svg>`
        };

        const projectsData = [
            { name: "Arogyaai", desc: "AI-powered health assistant for intelligent medical guidance.", impact: "500+ beta users | 2 hospital partnerships | 42% task completion rate", tags: ["Health Tech", "AI", "React"], link: "https://github.com/RIYA-06-ui/Arogyaai", logo: "health" },
            { name: "MedVault", desc: "Family health record vault designed for clarity and trust.", impact: "10,000+ records secured | Zero downtime | GDPR compliant", tags: ["Records", "Node", "UX"], link: "https://github.com/RIYA-06-ui/MedVault", logo: "vault" },
            { name: "Legal Pro", desc: "Digital legal workflow for organizing cases and documents.", impact: "Adopted by 5 law firms | 3x faster document retrieval", tags: ["Legal", "Dashboards"], link: "https://github.com/RIYA-06-ui/LegalPro", logo: "legal" },
            { name: "Finance Flow", desc: "Smart budgeting interface with calm, readable financial views.", impact: "Processed $1M+ in mocked transactions | 99% accuracy", tags: ["FinTech", "Next.js"], link: "https://github.com/RIYA-06-ui/FinanceFlow", logo: "finance" },
            { name: "Campus Connect", desc: "Student community and event platform for campus life.", impact: "2,000+ active students | 150+ events organized", tags: ["EdTech", "MERN"], link: "https://github.com/RIYA-06-ui/CampusConnect", logo: "campus" },
            { name: "Snapcut AI", desc: "AI-assisted media cutting tool for faster creative edits.", impact: "Reduced editing time by 60% | 1,000+ videos processed", tags: ["Creative", "OpenCV"], link: "https://github.com/RIYA-06-ui/Snapcut-AI", logo: "creative" }
        ];

        const projectsGrid = document.getElementById('projects-grid');

        const revealProjectCard = (card) => {
            if (card.dataset.revealed === 'true') return;
            card.dataset.revealed = 'true';
            card.classList.add('is-visible');
            // Free up GPU after animation
            setTimeout(() => {
                card.style.willChange = 'auto';
            }, 850);
        };

        const projectObserver = 'IntersectionObserver' in window
            ? new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        revealProjectCard(entry.target);
                        projectObserver.unobserve(entry.target); // fire once only
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -100px 0px'
            })
            : null;

        function renderProjects() {
            projectsGrid.innerHTML = '';

            projectsData.forEach((project, index) => {
                const card = document.createElement('article');
                card.className = 'project-card hover-target';
                card.dataset.index = index;
                card.style.setProperty('--reveal-delay', `${120 + index * 160}ms`);
                
                card.innerHTML = `
                    <div class="project-visual">
                        <div class="project-logo">${projectLogoMarks[project.logo]}</div>
                        <div class="project-overlay">
                            <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="view-project hover-target" aria-label="View ${project.name} project">View Project</a>
                        </div>
                    </div>
                    <div class="project-info">
                        <h3 class="project-title font-heading">${project.name}</h3>
                        <p class="project-description">${project.desc}</p>
                        <div class="project-impact" style="font-size: 0.85rem; color: var(--accent-violet); font-weight: 600; margin-bottom: 1rem; letter-spacing: 0.5px;">${project.impact || 'Production deployed'}</div>
                        <div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div>
                    </div>
                `;
                projectsGrid.appendChild(card);
                
                // 160ms gives the cards a choreographed logo-reveal cadence without making the section feel slow.
                if (projectObserver) {
                    setTimeout(() => projectObserver.observe(card), 50);
                } else {
                    revealProjectCard(card);
                }
            });

            // Re-bind hover targets for custom cursor
            if (window.innerWidth > 768) {
                document.querySelectorAll('.project-card').forEach(target => {
                    target.addEventListener('mouseenter', () => {
                        document.body.classList.add('hovering', 'hovering-project');
                    });
                    target.addEventListener('mouseleave', () => {
                        document.body.classList.remove('hovering', 'hovering-project');
                    });
                });
                document.querySelectorAll('.view-project').forEach(target => {
                    target.addEventListener('mouseenter', (e) => {
                        document.body.classList.remove('hovering-project');
                    });
                    target.addEventListener('mouseleave', (e) => {
                        document.body.classList.add('hovering-project');
                    });
                });
            }
        }

        renderProjects();

        // 8. Contact Form
        const form = document.getElementById('contact-form');
        const successMsg = document.getElementById('success-msg');

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('.btn-submit');
            btn.innerHTML = 'Sending...';
            
            const formData = {
                name: form.querySelector('input[id="name"]').value,
                email: form.querySelector('input[id="email"]').value,
                message: form.querySelector('textarea[id="message"]').value
            };
            
            try {
                // Use Formspree (free)
                const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });
                
                if (response.ok) {
                    successMsg.classList.add('show');
                    form.reset();
                    btn.innerHTML = 'Send Message';
                    setTimeout(() => successMsg.classList.remove('show'), 3000);
                } else {
                    btn.innerHTML = 'Error. Try again.';
                }
            } catch (err) {
                console.error('Error:', err);
                btn.innerHTML = 'Error. Try again.';
            }
        });

        // 9. Back to Top
        document.getElementById('back-to-top').addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });