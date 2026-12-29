/**
 * yasheswani.cv — Interactive Portfolio Script (Phase 2)
 * Vanilla JS | Zero dependencies | Accessible & prefers-reduced-motion aware
 */

(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const RECIPIENT_EMAIL = 'yasheswani111@gmail.com';

    // Concise factual descriptions for skill chips (no fabricated ratings)
    const SKILL_DESCRIPTIONS = {
        Python: 'Primary language for backend APIs, automation, OOP design, and data workflows.',
        Java: 'Core language for Object-Oriented Programming, data structures, and coursework.',
        JavaScript: 'Client-side interactivity, DOM APIs, async flows, and full-stack web logic.',
        'C#': 'Used to build structured Windows desktop applications on .NET Framework.',
        HTML5: 'Semantic markup, accessibility, SEO structure, and responsive document layout.',
        CSS3: 'Modern Grid/Flexbox layouts, custom properties, transitions, and responsive design.',
        'React.js': 'Component-based frontend architecture and interactive user interfaces.',
        'Tailwind CSS': 'Utility-first styling used for rapid, responsive frontend builds.',
        Django: 'Python web framework powering RESTful APIs, auth, and backend quiz logic.',
        '.NET Framework': 'Desktop runtime and tooling used for the modular Windows Calculator.',
        'Windows Forms': 'GUI framework for building event-driven Windows desktop interfaces.',
        PostgreSQL: 'Relational database managing persistent quiz, user, and result records.',
        SQL: 'Relational querying, schema design, joins, and structured data management.',
        DBMS: 'Normalization, relational modeling, keys, and database fundamentals.',
        GitHub: 'Version control, repository hosting, and project collaboration.',
        'VS Code': 'Primary editor for web development, Python, and JavaScript projects.',
        'IntelliJ IDEA': 'Java IDE used for OOP projects and coursework development.',
        Eclipse: 'Classic Java development environment for academic programming.',
        'Object-Oriented Programming': 'Encapsulation, modularity, and clean class-based design.',
        'Problem Solving': 'Breaking down requirements into clear, maintainable engineering steps.',
        Accountability: 'Owning deliverables end-to-end with reliable follow-through.',
        Adaptability: 'Picking up new frameworks and tooling quickly across projects.',
        Leadership: 'Guiding tasks proactively and supporting clear team communication.',
        'Team Collaboration': 'Working effectively with peers through shared workflows and reviews.'
    };

    // ---------- Toast Notification (cached DOM refs) ----------
    let toastTimer = null;
    let cachedToast = null;
    let cachedToastMsg = null;
    function showToast(message) {
        if (!cachedToast) {
            cachedToast = document.getElementById('toast');
            cachedToastMsg = document.getElementById('toastMessage');
        }
        if (!cachedToast || !cachedToastMsg) return;

        cachedToastMsg.textContent = message;
        cachedToast.classList.add('show');

        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            cachedToast.classList.remove('show');
        }, 3500);
    }

    // ---------- Modal Helpers (with focus restore & Escape) ----------
    let activeModal = null;
    let lastFocusedElement = null;

    function openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        if (activeModal && activeModal !== modal) {
            closeModal(activeModal.id, false);
        }

        lastFocusedElement = document.activeElement;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        activeModal = modal;

        const focusable = modal.querySelector('button, [href], input, textarea');
        if (focusable) {
            setTimeout(() => focusable.focus(), 60);
        }
    }

    function closeModal(modalId, restoreFocus = true) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (activeModal === modal) activeModal = null;

        if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    function initModals() {
        document.querySelectorAll('[data-modal-close]').forEach((btn) => {
            btn.addEventListener('click', () => closeModal(btn.dataset.modalClose));
        });

        document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) {
                    closeModal(backdrop.id);
                }
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && activeModal) {
                closeModal(activeModal.id);
            }
        });
    }

    // ---------- Sticky Navbar & Reading Progress Bar ----------
    function initScrollChrome() {
        const navbar = document.getElementById('navbar');
        const progress = document.getElementById('scrollProgress');
        const floatingTop = document.getElementById('floatingTopBtn');
        const timelines = document.querySelectorAll('.timeline');

        // Inject animated progress line into each timeline
        const timelineLines = [];
        timelines.forEach((tl) => {
            const line = document.createElement('div');
            line.className = 'timeline-progress-line';
            line.setAttribute('aria-hidden', 'true');
            tl.appendChild(line);
            timelineLines.push({ tl, line });
        });

        // Cache timeline layout geometry to avoid getBoundingClientRect() during scroll
        let timelineMetrics = [];
        const measureTimelines = () => {
            timelineMetrics = timelineLines.map(({ tl, line }) => {
                const rect = tl.getBoundingClientRect();
                return {
                    line,
                    top: rect.top + window.scrollY,
                    height: Math.max(rect.height, 1)
                };
            });
        };

        let ticking = false;
        let docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
        const update = () => {
            const scrollY = window.scrollY;
            const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

            if (navbar) navbar.classList.toggle('scrolled', scrollY > 40);
            if (progress) progress.style.transform = `scaleX(${ratio})`;
            if (floatingTop) floatingTop.classList.toggle('visible', scrollY > 420);

            // GPU-composited scaleY update using cached document coordinates
            const triggerY = scrollY + window.innerHeight * 0.72;
            for (let i = 0; i < timelineMetrics.length; i += 1) {
                const item = timelineMetrics[i];
                const scale = Math.min(Math.max((triggerY - item.top) / item.height, 0), 1);
                item.line.style.transform = `scaleY(${scale})`;
            }

            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        };

        const onResize = () => {
            docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
            measureTimelines();
            onScroll();
        };

        measureTimelines();
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize, { passive: true });

        // Pause decorative hero animations when scrolled off-screen
        const hero = document.getElementById('home');
        if (hero && 'IntersectionObserver' in window) {
            const heroObserver = new IntersectionObserver(
                (entries) => {
                    hero.classList.toggle('is-offscreen', !entries[0].isIntersecting);
                },
                { threshold: 0 }
            );
            heroObserver.observe(hero);
        }
    }

    // ---------- Mobile Navigation Drawer ----------
    function initMobileMenu() {
        const btn = document.getElementById('mobileMenuBtn');
        const menu = document.getElementById('mobileNav');
        if (!btn || !menu) return;

        const setOpen = (isOpen) => {
            menu.classList.toggle('active', isOpen);
            btn.classList.toggle('open', isOpen);
            btn.setAttribute('aria-expanded', String(isOpen));
        };

        btn.addEventListener('click', () => setOpen(!menu.classList.contains('active')));
        menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                setOpen(false);
                btn.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && menu.classList.contains('active')) {
                setOpen(false);
            }
        });
    }

    // ---------- Active Navigation Indicator ----------
    function initActiveNavObserver() {
        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        if (!sections.length || !navLinks.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        navLinks.forEach((link) => {
                            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                        });
                    }
                });
            },
            { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
    }

    // ---------- Scroll-Triggered Reveal Animations ----------
    function initScrollReveals() {
        const revealElements = document.querySelectorAll('.reveal');
        if (!revealElements.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealElements.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        // Fast, zero-stagger reveal observer so scrolling never feels delayed
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
        );

        revealElements.forEach((el) => observer.observe(el));
    }

    // ---------- Custom Cursor (Desktop fine-pointer, on-demand rAF, GPU transforms) ----------
    function initCustomCursor() {
        if (!isFinePointer || prefersReducedMotion) return;

        const dot = document.getElementById('cursorDot');
        const ring = document.getElementById('cursorRing');
        if (!dot || !ring) return;

        let mouseX = -100;
        let mouseY = -100;
        let ringX = -100;
        let ringY = -100;
        let started = false;
        let rafId = null;

        const render = () => {
            const dx = mouseX - ringX;
            const dy = mouseY - ringY;
            ringX += dx * 0.18;
            ringY += dy * 0.18;

            dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

            // Stop scheduling frames once ring settles (0% idle CPU)
            if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
                rafId = window.requestAnimationFrame(render);
            } else {
                ringX = mouseX;
                ringY = mouseY;
                ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
                rafId = null;
            }
        };

        const scheduleRender = () => {
            if (!rafId) {
                rafId = window.requestAnimationFrame(render);
            }
        };

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!started) {
                started = true;
                ringX = mouseX;
                ringY = mouseY;
                document.body.classList.add('custom-cursor-active');
            }
            scheduleRender();
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            document.body.classList.remove('custom-cursor-active');
        }, { passive: true });

        const interactiveSelector = 'a, button, .project-card, .cert-card, .skill-chip, input, textarea';
        document.addEventListener('mouseover', (e) => {
            document.body.classList.toggle('cursor-hover', Boolean(e.target.closest(interactiveSelector)));
        }, { passive: true });
    }

    // ---------- Animated Role Typewriter ----------
    function initRoleTyper() {
        const roleEl = document.getElementById('typedRole');
        if (!roleEl) return;

        const roles = [
            'Software Developer',
            'Full Stack Developer',
            'Problem Solver',
            'Technology Enthusiast'
        ];

        if (prefersReducedMotion) {
            roleEl.textContent = roles[0];
            return;
        }

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = false;

        const tick = () => {
            const current = roles[roleIndex];
            charIndex += isDeleting ? -1 : 1;
            roleEl.textContent = current.substring(0, charIndex);

            let delay = isDeleting ? 45 : 85;
            if (!isDeleting && charIndex === current.length) {
                delay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350;
            }

            setTimeout(tick, delay);
        };

        setTimeout(() => {
            isDeleting = true;
            tick();
        }, 2000);
    }

    // ---------- Interactive Hero (Cursor Glow, 3D Portrait Tilt, Magnetic Buttons) ----------
    function initHeroInteractions() {
        if (!isFinePointer || prefersReducedMotion) return;

        const hero = document.getElementById('home');
        const glow = document.getElementById('heroCursorGlow');
        if (hero && glow) {
            let heroRect = hero.getBoundingClientRect();
            let rafId = null;
            let gx = 0;
            let gy = 0;

            const refreshHeroRect = () => {
                heroRect = hero.getBoundingClientRect();
            };

            hero.addEventListener('mouseenter', refreshHeroRect, { passive: true });
            window.addEventListener('resize', refreshHeroRect, { passive: true });
            window.addEventListener('scroll', refreshHeroRect, { passive: true });

            hero.addEventListener('mousemove', (e) => {
                gx = e.clientX - heroRect.left;
                gy = e.clientY - heroRect.top;
                if (!rafId) {
                    rafId = window.requestAnimationFrame(() => {
                        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
                        rafId = null;
                    });
                }
            }, { passive: true });
        }

        // Subtle 3D tilt on portrait frame
        const frame = document.querySelector('.portrait-frame');
        if (frame) {
            frame.addEventListener('mousemove', (e) => {
                const rect = frame.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                frame.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
            }, { passive: true });

            frame.addEventListener('mouseleave', () => {
                frame.style.transform = '';
            });
        }

        // Subtle magnetic hover effect on hero CTA buttons
        document.querySelectorAll('.hero-actions .btn').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
                const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
                btn.style.transform = `translate(${x}px, ${y - 2}px)`;
            }, { passive: true });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    // ---------- Skill Category Filters & Hover Info Popover ----------
    function initSkillsInteractions() {
        const buttons = document.querySelectorAll('[data-skill-filter]');
        const cards = document.querySelectorAll('#skillsGrid [data-skill-category]');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.skillFilter;
                buttons.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });

                cards.forEach((card) => {
                    const show = filter === 'all' || card.dataset.skillCategory === filter;
                    card.classList.toggle('is-filtered-out', !show);
                    if (show) {
                        card.classList.remove('is-entering');
                        void card.offsetWidth;
                        card.classList.add('is-entering');
                        card.classList.add('is-visible');
                    }
                });
            });
        });

        // Skill info popover
        const popover = document.getElementById('skillPopover');
        const popoverTitle = document.getElementById('skillPopoverTitle');
        const popoverDesc = document.getElementById('skillPopoverDesc');
        if (!popover || !popoverTitle || !popoverDesc) return;

        const showPopover = (chip) => {
            const label = chip.textContent.trim();
            const desc = SKILL_DESCRIPTIONS[label];
            if (!desc) return;

            popoverTitle.textContent = label;
            popoverDesc.textContent = desc;
            popover.classList.add('visible');
            popover.setAttribute('aria-hidden', 'false');

            const rect = chip.getBoundingClientRect();
            const popRect = popover.getBoundingClientRect();
            let left = rect.left + rect.width / 2 - popRect.width / 2;
            left = Math.max(12, Math.min(left, window.innerWidth - popRect.width - 12));
            let top = rect.top - popRect.height - 10;
            if (top < 12) top = rect.bottom + 10;

            popover.style.left = `${left}px`;
            popover.style.top = `${top}px`;
        };

        const hidePopover = () => {
            popover.classList.remove('visible');
            popover.setAttribute('aria-hidden', 'true');
        };

        const skillsGrid = document.getElementById('skillsGrid');
        if (skillsGrid) {
            skillsGrid.querySelectorAll('.skill-chip').forEach((chip) => {
                chip.setAttribute('tabindex', '0');
            });

            let activeChip = null;
            skillsGrid.addEventListener('pointerover', (e) => {
                const chip = e.target.closest('.skill-chip');
                if (chip && chip !== activeChip) {
                    activeChip = chip;
                    showPopover(chip);
                }
            }, { passive: true });

            skillsGrid.addEventListener('pointerout', (e) => {
                if (activeChip && !e.relatedTarget?.closest('.skill-chip')) {
                    activeChip = null;
                    hidePopover();
                }
            }, { passive: true });

            skillsGrid.addEventListener('focusin', (e) => {
                const chip = e.target.closest('.skill-chip');
                if (chip) showPopover(chip);
            });

            skillsGrid.addEventListener('focusout', (e) => {
                if (!e.relatedTarget?.closest('.skill-chip')) hidePopover();
            });
        }

        window.addEventListener('scroll', hidePopover, { passive: true });
    }

    // ---------- Project Filters & Details Modal ----------
    function initProjectsInteractions() {
        const filterBtns = document.querySelectorAll('[data-project-filter]');
        const cards = document.querySelectorAll('#projectsGrid .project-card');

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.projectFilter;
                filterBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });

                cards.forEach((card) => {
                    const show = filter === 'all' || card.dataset.projectCategory === filter;
                    card.classList.toggle('is-filtered-out', !show);
                    if (show) {
                        card.classList.remove('is-entering');
                        void card.offsetWidth;
                        card.classList.add('is-entering');
                        card.classList.add('is-visible');
                    }
                });
            });
        });

        // Add subtle hover badge + click-to-open modal
        const previewEl = document.getElementById('projectModalPreview');
        const typeEl = document.getElementById('projectModalType');
        const dateEl = document.getElementById('projectModalDate');
        const titleEl = document.getElementById('projectModalTitle');
        const problemEl = document.getElementById('projectModalProblem');
        const descEl = document.getElementById('projectModalDesc');
        const featuresEl = document.getElementById('projectModalFeatures');
        const techEl = document.getElementById('projectModalTech');
        const actionsEl = document.getElementById('projectModalActions');

        const openProjectModal = (card) => {
            if (!previewEl || !titleEl) return;

            previewEl.innerHTML = card.querySelector('.preview-window')?.outerHTML || '';
            typeEl.textContent = card.querySelector('.project-type')?.textContent || '';
            dateEl.textContent = card.querySelector('.project-date')?.textContent || '';
            titleEl.textContent = card.querySelector('.project-title')?.textContent || '';
            problemEl.innerHTML = card.querySelector('.project-problem')?.innerHTML || '';
            descEl.textContent = card.querySelector('.project-description')?.textContent || '';
            featuresEl.innerHTML = card.querySelector('.project-features')?.innerHTML || '';
            techEl.innerHTML = card.querySelector('.tech-stack')?.innerHTML || '';
            actionsEl.innerHTML = card.querySelector('.project-actions')?.innerHTML || '';

            // Wire pending link toast inside modal clone
            actionsEl.querySelectorAll('[data-pending-link="true"]').forEach((link) => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    showToast('Live deployment link coming soon — view the full source code on GitHub.');
                });
            });

            openModal('projectModal');
        };

        cards.forEach((card) => {
            const preview = card.querySelector('.project-preview');
            if (preview && !preview.querySelector('.project-preview-hint')) {
                const hint = document.createElement('span');
                hint.className = 'project-preview-hint';
                hint.textContent = 'View Details';
                preview.appendChild(hint);
            }

            card.addEventListener('click', (e) => {
                if (e.target.closest('a, button')) return;
                openProjectModal(card);
            });
        });

        // Wire pending links directly on cards
        document.querySelectorAll('[data-pending-link="true"]').forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Live deployment link coming soon — view the full source code on GitHub.');
            });
        });
    }

    // ---------- Certificate Lightbox with Next/Prev & Keyboard Nav ----------
    function initCertificateLightbox() {
        const cards = Array.from(document.querySelectorAll('.cert-card'));
        const modalImg = document.getElementById('certModalImage');
        const modalTitle = document.getElementById('certModalTitle');
        const modalIssuer = document.getElementById('certModalIssuer');
        const modalDate = document.getElementById('certModalDate');
        const modalCounter = document.getElementById('certModalCounter');
        const modalPdfLink = document.getElementById('certModalPdfLink');
        const prevBtn = document.getElementById('certPrevBtn');
        const nextBtn = document.getElementById('certNextBtn');

        if (!cards.length || !modalImg) return;

        let currentIndex = 0;

        const renderCert = (index) => {
            currentIndex = (index + cards.length) % cards.length;
            const card = cards[currentIndex];
            const img = card.querySelector('.cert-cover img');
            const title = card.querySelector('h3')?.textContent || '';
            const issuer = card.querySelector('.cert-issuer')?.textContent || '';
            const date = card.querySelector('.cert-date')?.textContent || '';
            const pdfHref = card.querySelector('.cert-link')?.getAttribute('href') || '#';

            modalImg.src = img?.getAttribute('src') || '';
            modalImg.alt = img?.getAttribute('alt') || title;
            modalTitle.textContent = title;
            modalIssuer.textContent = issuer;
            modalDate.textContent = date;
            modalPdfLink.href = pdfHref;
            modalCounter.textContent = `${currentIndex + 1} / ${cards.length}`;
        };

        cards.forEach((card, index) => {
            const cover = card.querySelector('.cert-cover');
            if (cover && !cover.querySelector('.cert-cover-hint')) {
                const hint = document.createElement('span');
                hint.className = 'cert-cover-hint';
                hint.textContent = 'Preview Certificate';
                cover.appendChild(hint);
            }

            card.addEventListener('click', (e) => {
                if (e.target.closest('a.cert-link')) return;
                renderCert(index);
                openModal('certModal');
            });
        });

        prevBtn?.addEventListener('click', () => renderCert(currentIndex - 1));
        nextBtn?.addEventListener('click', () => renderCert(currentIndex + 1));

        document.addEventListener('keydown', (e) => {
            const certModal = document.getElementById('certModal');
            if (!certModal?.classList.contains('open')) return;
            if (e.key === 'ArrowLeft') renderCert(currentIndex - 1);
            if (e.key === 'ArrowRight') renderCert(currentIndex + 1);
        });
    }

    // ---------- Contact Copy Email & Form Validation ----------
    function initContact() {
        const copyBtn = document.getElementById('copyEmailBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', async () => {
                const email = copyBtn.dataset.email || RECIPIENT_EMAIL;
                try {
                    await navigator.clipboard.writeText(email);
                    copyBtn.classList.add('copied');
                    copyBtn.querySelector('span').textContent = 'Copied';
                    showToast(`Copied ${email} to clipboard.`);
                    setTimeout(() => {
                        copyBtn.classList.remove('copied');
                        copyBtn.querySelector('span').textContent = 'Copy';
                    }, 2200);
                } catch {
                    showToast(`Email: ${email}`);
                }
            });
        }

        const form = document.getElementById('contactForm');
        if (!form) return;

        const fields = [
            {
                id: 'name',
                errorId: 'nameError',
                validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
            },
            {
                id: 'email',
                errorId: 'emailError',
                validate: (v) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
            },
            {
                id: 'subject',
                errorId: 'subjectError',
                validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a short subject.')
            },
            {
                id: 'message',
                errorId: 'messageError',
                validate: (v) => (v.trim().length >= 10 ? '' : 'Please write a message (at least 10 characters).')
            }
        ];

        const validateField = (field) => {
            const input = document.getElementById(field.id);
            const errorEl = document.getElementById(field.errorId);
            if (!input || !errorEl) return true;

            const errorMessage = field.validate(input.value);
            errorEl.textContent = errorMessage;
            input.closest('.form-group')?.classList.toggle('has-error', Boolean(errorMessage));
            input.setAttribute('aria-invalid', String(Boolean(errorMessage)));
            return !errorMessage;
        };

        fields.forEach((field) => {
            const input = document.getElementById(field.id);
            input?.addEventListener('blur', () => validateField(field));
            input?.addEventListener('input', () => {
                if (input.closest('.form-group')?.classList.contains('has-error')) {
                    validateField(field);
                }
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!fields.every(validateField)) {
                showToast('Please fix the highlighted fields before continuing.');
                return;
            }

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            const mailtoSubject = encodeURIComponent(`[yasheswani.cv] ${subject}`);
            const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;
            showToast('Opening your email client to send the message.');
        });
    }

    // ---------- Scroll to Top Buttons ----------
    function initScrollTop() {
        const scrollHandler = () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        };

        document.getElementById('scrollTopBtn')?.addEventListener('click', scrollHandler);
        document.getElementById('floatingTopBtn')?.addEventListener('click', scrollHandler);
    }

    // ---------- Developer Terminal Easter Egg (Ctrl+K) ----------
    function initTerminal() {
        const openBtn = document.getElementById('openTerminalBtn');
        const form = document.getElementById('terminalForm');
        const input = document.getElementById('terminalInput');
        const output = document.getElementById('terminalOutput');
        if (!form || !input || !output) return;

        const appendLine = (text, cls = '') => {
            const p = document.createElement('p');
            if (cls) p.className = cls;
            p.textContent = text;
            output.appendChild(p);
            output.scrollTop = output.scrollHeight;
        };

        const jumpTo = (selector, label) => {
            closeModal('terminalModal');
            document.querySelector(selector)?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            showToast(`Jumped to ${label}.`);
        };

        const commands = {
            help: () => {
                appendLine('Available commands:', 'term-accent');
                appendLine('  about | skills | projects | experience | education | certificates | contact');
                appendLine('  resume  — download current PDF resume');
                appendLine('  clear   — clear output');
                appendLine('  exit    — close terminal');
            },
            about: () => jumpTo('#about', 'About'),
            skills: () => jumpTo('#skills', 'Skills'),
            projects: () => jumpTo('#projects', 'Projects'),
            experience: () => jumpTo('#experience', 'Experience'),
            education: () => jumpTo('#education', 'Education'),
            certificates: () => jumpTo('#certificates', 'Certificates'),
            contact: () => jumpTo('#contact', 'Contact'),
            resume: () => {
                const a = document.createElement('a');
                a.href = 'Assets/24E100A09_YASHESWANI_ITER.pdf';
                a.download = '';
                a.click();
                appendLine('Downloading Assets/24E100A09_YASHESWANI_ITER.pdf...', 'term-accent');
            },
            clear: () => {
                output.innerHTML = '';
            },
            exit: () => closeModal('terminalModal')
        };

        const toggleTerminal = () => {
            const modal = document.getElementById('terminalModal');
            if (modal?.classList.contains('open')) {
                closeModal('terminalModal');
            } else {
                openModal('terminalModal');
                setTimeout(() => input.focus(), 80);
            }
        };

        openBtn?.addEventListener('click', toggleTerminal);

        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                toggleTerminal();
            }
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const raw = input.value.trim().toLowerCase();
            input.value = '';
            if (!raw) return;

            appendLine(`>_ ${raw}`, 'term-muted');
            if (commands[raw]) {
                commands[raw]();
            } else {
                appendLine(`Unknown command: "${raw}". Type "help" for options.`);
            }
        });
    }

    // ---------- Creative Delegated Card Spotlight Glow ----------
    function initCardSpotlights() {
        if (!isFinePointer || prefersReducedMotion) return;

        const selector = '.skill-card, .project-card, .cert-card, .timeline-card';
        let rafId = null;
        let lastEvent = null;

        document.addEventListener('pointermove', (e) => {
            if (!e.target.closest(selector)) return;
            lastEvent = e;
            if (!rafId) {
                rafId = window.requestAnimationFrame(() => {
                    const card = lastEvent?.target.closest(selector);
                    if (card) {
                        const rect = card.getBoundingClientRect();
                        card.style.setProperty('--mx', `${lastEvent.clientX - rect.left}px`);
                        card.style.setProperty('--my', `${lastEvent.clientY - rect.top}px`);
                    }
                    rafId = null;
                });
            }
        }, { passive: true });
    }

    // ---------- Screenshot / Print Safety (reveal all sections immediately) ----------
    function initScreenshotSafety() {
        const revealAll = () => {
            document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
        };

        window.addEventListener('beforeprint', revealAll);

        // If the page is loaded directly at a hash/anchor, make sure all above/target sections show
        if (window.location.hash) {
            revealAll();
        }
    }

    // ---------- Initialize Everything (lightweight, zero continuous mouse loops) ----------
    document.addEventListener('DOMContentLoaded', () => {
        initModals();
        initScrollChrome();
        initMobileMenu();
        initActiveNavObserver();
        initScrollReveals();
        initRoleTyper();
        initSkillsInteractions();
        initProjectsInteractions();
        initCertificateLightbox();
        initContact();
        initScrollTop();
        initTerminal();
        initScreenshotSafety();
    });
})();
