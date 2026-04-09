/* ═══════════════════════════════════════════════════
   4MOVE — LUXURY INTERACTIVE LAYER
   GSAP timelines, Lenis smooth scroll, custom cursor,
   menu overlay, PiP parallax, scroll-triggered reveals,
   i18n translation engine
═══════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ─── GLOBALS ───
    let lenis;
    let isMenuOpen = false;
    let menuTimeline;
    let currentLang = 'fr';

    // EmailJS — replace when you configure your account
    const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
    const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
    const EMAILJS_CONTACT_TEMPLATE_ID = 'YOUR_CONTACT_TEMPLATE_ID';
    const EMAILJS_ESTIMATE_TEMPLATE_ID = 'YOUR_ESTIMATE_TEMPLATE_ID';

    // ─── WAIT FOR DEPENDENCIES ───
    function onReady(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    onReady(init);

    // ═══════════════════════════════════════════
    // INIT
    // ═══════════════════════════════════════════
    function init() {
        initLoader();
    }

    function initAfterLoad() {
        initLenis();
        initCursor();
        initI18n();
        initHeroTimeline();
        initPipParallax();
        initBurgerMenu();
        initMenuPreview();
        initScrollReveals();
        initCountUp();
        initArvidsjaurrClock();
        initMarqueeSpeed();
        initFloatingCards();
        initTripEstimator();
        initContactForm();
    }

    // ═══════════════════════════════════════════
    // LOADER
    // ═══════════════════════════════════════════
    function initLoader() {
        const loader = document.getElementById('loader');
        const progress = document.getElementById('loaderProgress');
        if (!loader || !progress) { initAfterLoad(); return; }

        let p = 0;
        const interval = setInterval(() => {
            p += Math.random() * 15 + 5;
            if (p > 100) p = 100;
            progress.style.width = p + '%';

            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    gsap.to(loader, {
                        opacity: 0,
                        duration: 0.8,
                        ease: 'power2.inOut',
                        onComplete() {
                            loader.style.display = 'none';
                            initAfterLoad();
                        }
                    });
                }, 400);
            }
        }, 100);
    }

    // ═══════════════════════════════════════════
    // LENIS SMOOTH SCROLL
    // ═══════════════════════════════════════════
    function initLenis() {
        if (typeof Lenis === 'undefined') return;

        lenis = new Lenis({
            lerp: 0.07,
            smoothWheel: true,
            wheelMultiplier: 0.8
        });

        // Sync with GSAP
        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        // Handle anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    if (isMenuOpen) {
                        closeMenu();
                        // Wait for menu close animation + Lenis restart (1000ms in closeMenu)
                        setTimeout(() => {
                            lenis.scrollTo(target, { offset: -60 });
                        }, 1050);
                    } else {
                        lenis.scrollTo(target, { offset: -60 });
                    }
                }
            });
        });
    }

    // ═══════════════════════════════════════════
    // CUSTOM CURSOR
    // ═══════════════════════════════════════════
    function initCursor() {
        // Skip on touch devices
        if (matchMedia('(pointer: coarse)').matches) return;

        const dot = document.querySelector('.cursor-dot');
        const ring = document.querySelector('.cursor-ring');
        if (!dot || !ring) return;

        let mouseX = 0, mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Dot follows exactly
            gsap.to(dot, {
                x: mouseX,
                y: mouseY,
                duration: 0.1,
                ease: 'power2.out'
            });

            // Ring follows with lag
            gsap.to(ring, {
                x: mouseX,
                y: mouseY,
                duration: 0.35,
                ease: 'power2.out'
            });
        });

        // Hover states
        const hoverTargets = document.querySelectorAll('a, button, .offering, .btn, .menu__link, .lang-switcher__trigger, .lang-switcher__option');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => ring.classList.add('is-hovering'));
            el.addEventListener('mouseleave', () => ring.classList.remove('is-hovering'));
        });
    }

    // ═══════════════════════════════════════════
    // I18N — TRANSLATION ENGINE
    // ═══════════════════════════════════════════
    function initI18n() {
        if (typeof TRANSLATIONS === 'undefined' || typeof LANG_META === 'undefined') return;

        const switcher = document.getElementById('langSwitcher');
        const trigger = document.getElementById('langTrigger');
        const dropdown = document.getElementById('langDropdown');
        const currentLabel = document.getElementById('langCurrent');
        if (!switcher || !trigger || !dropdown) return;

        // Detect initial language
        const stored = localStorage.getItem('4move-lang');
        const browserLang = (navigator.language || '').split('-')[0].toLowerCase();
        const detected = stored || (TRANSLATIONS[browserLang] ? browserLang : 'fr');
        currentLang = detected;

        // Apply initial translations
        applyTranslations(currentLang);
        updateSwitcherUI(currentLang);

        // Toggle dropdown
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = switcher.classList.contains('is-open');
            if (isOpen) {
                closeLangDropdown();
            } else {
                switcher.classList.add('is-open');
                trigger.setAttribute('aria-expanded', 'true');
                dropdown.setAttribute('aria-hidden', 'false');
            }
        });

        // Language selection
        dropdown.addEventListener('click', (e) => {
            const option = e.target.closest('.lang-switcher__option');
            if (!option) return;

            const lang = option.dataset.lang;
            if (lang && TRANSLATIONS[lang]) {
                currentLang = lang;
                localStorage.setItem('4move-lang', lang);
                applyTranslations(lang);
                updateSwitcherUI(lang);
                closeLangDropdown();
            }
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!switcher.contains(e.target)) {
                closeLangDropdown();
            }
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeLangDropdown();
        });

        function closeLangDropdown() {
            switcher.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('aria-hidden', 'true');
        }

        function updateSwitcherUI(lang) {
            const meta = LANG_META[lang];
            if (meta) {
                currentLabel.textContent = meta.label;
            }

            // Update active state
            dropdown.querySelectorAll('.lang-switcher__option').forEach(opt => {
                opt.classList.toggle('is-active', opt.dataset.lang === lang);
            });
        }
    }

    function applyTranslations(lang) {
        const t = TRANSLATIONS[lang];
        if (!t) return;

        // Update html lang attribute
        document.documentElement.lang = lang === 'se' ? 'sv' : lang;

        // Update <title>
        const titleEl = document.querySelector('title[data-i18n]');
        if (titleEl && t[titleEl.dataset.i18n]) {
            document.title = t[titleEl.dataset.i18n];
        }

        // Update meta description
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const mapping = el.dataset.i18nAttr; // e.g. "content:meta_description"
            const parts = mapping.split(':');
            if (parts.length === 2 && t[parts[1]]) {
                el.setAttribute(parts[0], t[parts[1]]);
            }
        });

        // Update text content
        document.querySelectorAll('[data-i18n]').forEach(el => {
            // Skip <title> — already handled above
            if (el.tagName === 'TITLE') return;
            const key = el.dataset.i18n;
            if (t[key] !== undefined) {
                el.textContent = t[key];
            }
        });

        // Update HTML content (for elements with <em> tags etc.)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.dataset.i18nHtml;
            if (key === 'hero_title_2') {
                const prefix = t.hero_title_2_prefix || '';
                const em = t.hero_title_2_em || 'Drift';
                el.innerHTML = prefix + '<em>' + em + '</em>';
            } else if (key === 'contact_heading') {
                const prefix = t.contact_heading_prefix || '';
                const em = t.contact_heading_em || '';
                el.innerHTML = prefix + '<em>' + em + '</em>';
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.dataset.i18nPlaceholder;
            if (t[key] !== undefined) {
                el.placeholder = t[key];
            }
        });

        // Notify interactive components to refresh dynamic labels/texts
        document.dispatchEvent(new CustomEvent('i18n:updated'));
    }

    // Helper: get translation for current language
    function t(key) {
        const lang = currentLang || 'fr';
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.fr;
        return dict[key] || TRANSLATIONS.fr[key] || key;
    }

    // ═══════════════════════════════════════════
    // HERO TIMELINE
    // ═══════════════════════════════════════════
    function initHeroTimeline() {
        const heroLines = document.querySelectorAll('.hero__title-line');
        const tagline = document.querySelector('.hero__tagline');
        const scrollIndicator = document.querySelector('.hero__scroll-indicator');
        const pip = document.querySelector('.hero__pip');

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.to(heroLines, {
            y: 0,
            duration: 1.4,
            stagger: 0.15,
            ease: 'expo.out'
        })
            .to(tagline, {
                opacity: 1,
                duration: 1,
                ease: 'power2.out'
            }, '-=0.6')
            .to(pip, {
                opacity: 1,
                duration: 1.2,
                ease: 'power2.out'
            }, '-=0.8')
            .to(scrollIndicator, {
                opacity: 1,
                duration: 0.8,
                ease: 'power2.out'
            }, '-=0.4');

        // Scroll-driven hero fade
        gsap.to('.hero__content', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            y: -80,
            opacity: 0
        });

        gsap.to('.hero__pip', {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            },
            y: -60,
            opacity: 0
        });
    }

    // ═══════════════════════════════════════════
    // PIP PARALLAX
    // ═══════════════════════════════════════════
    function initPipParallax() {
        const pip = document.getElementById('heroPip');
        if (!pip || matchMedia('(pointer: coarse)').matches) return;

        document.addEventListener('mousemove', (e) => {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const moveX = (e.clientX - centerX) / centerX;
            const moveY = (e.clientY - centerY) / centerY;

            gsap.to(pip, {
                x: moveX * 20,
                y: moveY * 15,
                duration: 1,
                ease: 'power2.out'
            });
        });
    }

    // ═══════════════════════════════════════════
    // BURGER MENU
    // ═══════════════════════════════════════════
    function initBurgerMenu() {
        const burger = document.getElementById('navBurger');
        const overlay = document.getElementById('menuOverlay');
        if (!burger || !overlay) return;

        const links = overlay.querySelectorAll('.menu__link');
        const footer = overlay.querySelector('.menu__footer');

        // Build GSAP timeline (paused)
        menuTimeline = gsap.timeline({ paused: true });

        menuTimeline
            .to(overlay, {
                clipPath: 'circle(150% at calc(100% - 60px) 40px)',
                duration: 1,
                ease: 'expo.inOut'
            })
            .to(links, {
                opacity: 1,
                x: 0,
                duration: 0.6,
                stagger: 0.08,
                ease: 'power3.out'
            }, '-=0.4')
            .to(footer, {
                opacity: 1,
                duration: 0.4,
                ease: 'power2.out'
            }, '-=0.2');

        burger.addEventListener('click', () => {
            if (isMenuOpen) closeMenu();
            else openMenu();
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isMenuOpen) closeMenu();
        });
    }

    function openMenu() {
        isMenuOpen = true;
        const burger = document.getElementById('navBurger');
        const overlay = document.getElementById('menuOverlay');

        burger.classList.add('is-active');
        burger.setAttribute('aria-expanded', 'true');
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');

        if (lenis) lenis.stop();
        menuTimeline.play();
    }

    function closeMenu() {
        isMenuOpen = false;
        const burger = document.getElementById('navBurger');
        const overlay = document.getElementById('menuOverlay');

        burger.classList.remove('is-active');
        burger.setAttribute('aria-expanded', 'false');

        menuTimeline.reverse();

        setTimeout(() => {
            overlay.classList.remove('is-open');
            overlay.setAttribute('aria-hidden', 'true');
            if (lenis) lenis.start();
        }, 1000);
    }

    // ═══════════════════════════════════════════
    // MENU PREVIEW IMAGE
    // ═══════════════════════════════════════════
    function initMenuPreview() {
        const links = document.querySelectorAll('.menu__link');
        const imgs = document.querySelectorAll('.menu__preview-img');
        if (!links.length || !imgs.length) return;

        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                const previewId = link.dataset.preview;

                imgs.forEach(img => {
                    if (img.dataset.preview === previewId) {
                        img.classList.add('active');
                    } else {
                        img.classList.remove('active');
                    }
                });
            });
        });
    }

    // ═══════════════════════════════════════════
    // SCROLL REVEALS
    // ═══════════════════════════════════════════
    function initScrollReveals() {
        const reveals = document.querySelectorAll('.reveal-up');

        reveals.forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    end: 'top 60%',
                    toggleActions: 'play none none none'
                },
                opacity: 1,
                y: 0,
                duration: 1,
                ease: 'power3.out'
            });
        });
    }

    // ═══════════════════════════════════════════
    // COUNT-UP ANIMATION
    // ═══════════════════════════════════════════
    function initCountUp() {
        const counters = document.querySelectorAll('.stats__value[data-count]');
        if (!counters.length) return;

        counters.forEach(counter => {
            const target = parseInt(counter.dataset.count, 10);
            const isNegative = target < 0;
            const absTarget = Math.abs(target);

            ScrollTrigger.create({
                trigger: counter,
                start: 'top 80%',
                once: true,
                onEnter() {
                    gsap.to({ val: 0 }, {
                        val: absTarget,
                        duration: 2,
                        ease: 'power2.out',
                        onUpdate() {
                            const current = Math.floor(this.targets()[0].val);
                            counter.textContent = (isNegative ? '-' : '') + current;
                        }
                    });
                }
            });
        });
    }

    // ═══════════════════════════════════════════
    // ARVIDSJAUR CLOCK
    // ═══════════════════════════════════════════
    function initArvidsjaurrClock() {
        const clockEl = document.getElementById('arvidsjaur-clock');
        if (!clockEl) return;

        function updateClock() {
            const now = new Date();
            const options = {
                timeZone: 'Europe/Stockholm',
                hour: '2-digit',
                minute: '2-digit',
                hour12: false
            };
            clockEl.textContent = new Intl.DateTimeFormat('en-GB', options).format(now);
        }

        updateClock();
        setInterval(updateClock, 30000);
    }

    // ═══════════════════════════════════════════
    // MARQUEE SCROLL SPEED
    // ═══════════════════════════════════════════
    function initMarqueeSpeed() {
        const track = document.querySelector('.marquee__track');
        if (!track) return;

        // Speed up marquee on scroll
        ScrollTrigger.create({
            trigger: '.marquee',
            start: 'top bottom',
            end: 'bottom top',
            onUpdate(self) {
                const speed = 20 - (self.progress * 10);
                track.style.animationDuration = Math.max(5, speed) + 's';
            }
        });
    }

    // ═══════════════════════════════════════════
    // FLOATING CARDS (OFFERINGS) — GSAP REVEALS
    // ═══════════════════════════════════════════
    function initFloatingCards() {
        const container = document.getElementById('floatingCards');
        if (!container) return;

        const cards = container.querySelectorAll('.fcard');
        if (!cards.length) return;

        // Stagger-reveal cards on scroll
        gsap.set(cards, { opacity: 0, y: 40 });

        ScrollTrigger.create({
            trigger: container,
            start: 'top 80%',
            once: true,
            onEnter() {
                gsap.to(cards, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.15,
                    ease: 'power3.out'
                });
            }
        });
    }

    // ═══════════════════════════════════════════
    // TRIP ESTIMATOR
    // ═══════════════════════════════════════════
    function initTripEstimator() {
        const toggle = document.getElementById('estimatorToggle');
        const panel = document.getElementById('estimatorPanel');
        const formula = document.getElementById('estimatorFormula');
        const andros = document.getElementById('estimatorAndros');
        const dates = document.getElementById('estimatorDates');
        const travelPack = document.getElementById('estimatorTravelPack');
        const insurance = document.getElementById('estimatorInsurance');
        const activitiesWrap = document.getElementById('estimatorActivities');
        const priceEl = document.getElementById('estimatorPrice');
        const hintEl = document.getElementById('estimatorHint');
        const summaryBody = document.getElementById('estimatorSummaryBody');
        const summaryTotal = document.getElementById('estimatorSummaryTotal');
        const mailForm = document.getElementById('estimatorMailForm');
        const sendBtn = document.getElementById('estimatorSendBtn');
        const mailStatus = document.getElementById('estimatorMailStatus');
        const lastNameInput = document.getElementById('estimateLastName');
        const firstNameInput = document.getElementById('estimateFirstName');
        const emailInput = document.getElementById('estimateEmail');
        if (!toggle || !panel || !formula || !andros || !dates || !travelPack || !insurance || !activitiesWrap || !priceEl || !hintEl || !summaryBody || !summaryTotal || !mailForm || !sendBtn || !mailStatus || !lastNameInput || !firstNameInput || !emailInput) return;

        const basePrices = {
            bronze: 4900,
            silver: 5890,
            gold: 9750,
            porsche: 10850
        };

        const androsPrices = {
            none: 0,
            andros_2wd: 1100,
            andros_4wd: 1600,
            andros_both: 2550
        };

        const travelPackPrices = {
            none: 0,
            pack_a: 1750,
            pack_aplus: 2390,
            pack_b: 2290,
            pack_bplus: 2990
        };

        const activitiesPrices = {
            snowmobile_half_day: 420,
            musher_experience: 560,
            chalet_evening: 320,
            non_driver_partner: 690
        };

        function formulaLabels() {
            return {
                bronze: t('estimator_formula_bronze'),
                silver: t('estimator_formula_silver'),
                gold: t('estimator_formula_gold'),
                porsche: t('estimator_formula_porsche')
            };
        }

        function androsLabels() {
            return {
                none: t('estimator_andros_none'),
                andros_2wd: t('estimator_andros_2wd_short'),
                andros_4wd: t('estimator_andros_4wd_short'),
                andros_both: t('estimator_andros_both_short')
            };
        }

        function travelPackLabels() {
            return {
                none: t('estimator_pack_none_short'),
                pack_a: t('estimator_pack_a'),
                pack_aplus: t('estimator_pack_aplus'),
                pack_b: t('estimator_pack_b'),
                pack_bplus: t('estimator_pack_bplus')
            };
        }

        function activityLabels() {
            return {
                snowmobile_half_day: t('estimator_activity_snowmobile'),
                musher_experience: t('estimator_activity_musher'),
                chalet_evening: t('estimator_activity_chalet'),
                non_driver_partner: t('estimator_activity_partner')
            };
        }

        const MAX_ACTIVITIES = 4;
        const INSURANCE_PRICE = 240;
        const GENEROUS_MULTIPLIER = 1.2;
        const GENEROUS_FIXED_BUFFER = 350;
        const ESTIMATOR_EMAILJS_PUBLIC_KEY = 'YOUR_ESTIMATE_PUBLIC_KEY';
        const ESTIMATOR_EMAILJS_SERVICE_ID = 'YOUR_ESTIMATE_SERVICE_ID';
        const ESTIMATOR_EMAILJS_TEMPLATE_ID = 'YOUR_ESTIMATE_TEMPLATE_ID';

        const checkboxes = Array.from(activitiesWrap.querySelectorAll('input[type="checkbox"]'));

        toggle.addEventListener('click', () => {
            const isHidden = panel.hidden;
            panel.hidden = !isHidden;
            toggle.textContent = isHidden ? t('estimator_toggle_close') : t('estimator_toggle_open');
            if (isHidden) {
                panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });

        formula.addEventListener('change', updateEstimate);
        andros.addEventListener('change', updateEstimate);
        dates.addEventListener('change', updateEstimate);
        travelPack.addEventListener('change', updateEstimate);
        insurance.addEventListener('change', updateEstimate);
        checkboxes.forEach((checkbox) => {
            checkbox.addEventListener('change', () => {
                const checked = checkboxes.filter(cb => cb.checked);

                if (checked.length > MAX_ACTIVITIES) {
                    checkbox.checked = false;
                    hintEl.textContent = t('estimator_max_activities');
                    setTimeout(() => {
                        const count = checkboxes.filter(cb => cb.checked).length;
                        hintEl.textContent = count + '/4 ' + t('estimator_activities_selected');
                    }, 1400);
                    return;
                }

                updateEstimate();
            });
        });

        function formatEuro(value) {
            return new Intl.NumberFormat('fr-FR', {
                style: 'currency',
                currency: 'EUR',
                maximumFractionDigits: 0
            }).format(value);
        }

        function getEstimateData() {
            const selectedFormula = formula.value;
            const selectedActivities = checkboxes.filter(cb => cb.checked).map(cb => cb.value);
            const selectedAndros = andros.value;
            const selectedTravelPack = travelPack.value;
            const selectedDate = dates.value;
            const hasInsurance = insurance.checked;

            const base = basePrices[selectedFormula] || basePrices.bronze;
            const extras = selectedActivities.reduce((sum, key) => sum + (activitiesPrices[key] || 0), 0);
            const androsExtra = androsPrices[selectedAndros] || 0;
            const travelExtra = travelPackPrices[selectedTravelPack] || 0;
            const insuranceExtra = hasInsurance ? INSURANCE_PRICE : 0;
            const dateSeasonBoost = selectedDate.includes('mar') ? 180 : 0;

            const rawTotal = base + extras + androsExtra + travelExtra + insuranceExtra + dateSeasonBoost;
            const generousTotal = Math.ceil((rawTotal * GENEROUS_MULTIPLIER + GENEROUS_FIXED_BUFFER) / 10) * 10;

            return {
                selectedFormula,
                selectedActivities,
                selectedAndros,
                selectedTravelPack,
                selectedDate,
                hasInsurance,
                base,
                androsExtra,
                travelExtra,
                insuranceExtra,
                dateSeasonBoost,
                generousTotal
            };
        }

        function setSummaryRows(data) {
            const fLabels = formulaLabels();
            const aLabels = androsLabels();
            const pLabels = travelPackLabels();
            const actLabels = activityLabels();
            const rows = [];
            rows.push('<tr><td>' + t('estimator_row_program') + '</td><td>' + fLabels[data.selectedFormula] + '</td><td>' + formatEuro(data.base) + '</td></tr>');
            rows.push('<tr><td>' + t('estimator_row_andros') + '</td><td>' + aLabels[data.selectedAndros] + '</td><td>' + formatEuro(data.androsExtra) + '</td></tr>');
            rows.push('<tr><td>' + t('estimator_row_date') + '</td><td>' + data.selectedDate + '</td><td>' + formatEuro(data.dateSeasonBoost) + '</td></tr>');
            rows.push('<tr><td>' + t('estimator_row_pack') + '</td><td>' + pLabels[data.selectedTravelPack] + '</td><td>' + formatEuro(data.travelExtra) + '</td></tr>');

            if (data.selectedActivities.length) {
                data.selectedActivities.forEach((activityKey) => {
                    rows.push('<tr><td>' + t('estimator_row_activity') + '</td><td>' + actLabels[activityKey] + '</td><td>' + formatEuro(activitiesPrices[activityKey] || 0) + '</td></tr>');
                });
            } else {
                rows.push('<tr><td>' + t('estimator_row_activities') + '</td><td>' + t('estimator_none') + '</td><td>' + formatEuro(0) + '</td></tr>');
            }

            rows.push('<tr><td>' + t('estimator_row_insurance') + '</td><td>' + (data.hasInsurance ? t('estimator_yes') : t('estimator_no')) + '</td><td>' + formatEuro(data.insuranceExtra) + '</td></tr>');
            summaryBody.innerHTML = rows.join('');
            summaryTotal.textContent = formatEuro(data.generousTotal);
        }

        function updateEstimate() {
            const data = getEstimateData();
            hintEl.textContent = data.selectedActivities.length + '/4 ' + t('estimator_activities_selected');
            priceEl.textContent = t('estimator_from') + ' ' + formatEuro(data.generousTotal);
            setSummaryRows(data);
        }

        mailForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            mailStatus.textContent = '';

            const missingConfig = ESTIMATOR_EMAILJS_PUBLIC_KEY.includes('YOUR_')
                || ESTIMATOR_EMAILJS_SERVICE_ID.includes('YOUR_')
                || ESTIMATOR_EMAILJS_TEMPLATE_ID.includes('YOUR_');

            if (missingConfig || typeof emailjs === 'undefined') {
                mailStatus.textContent = t('estimator_mail_not_configured');
                return;
            }

            const data = getEstimateData();
            const activitiesText = data.selectedActivities.length
                ? data.selectedActivities.map((key) => activityLabels()[key]).join(', ')
                : t('estimator_none');

            sendBtn.disabled = true;
            sendBtn.textContent = t('estimator_sending');

            try {
                emailjs.init(ESTIMATOR_EMAILJS_PUBLIC_KEY);
                await emailjs.send(ESTIMATOR_EMAILJS_SERVICE_ID, ESTIMATOR_EMAILJS_TEMPLATE_ID, {
                    customer_lastname: lastNameInput.value.trim(),
                    customer_firstname: firstNameInput.value.trim(),
                    customer_email: emailInput.value.trim(),
                    selected_formula: formulaLabels()[data.selectedFormula],
                    selected_date: data.selectedDate,
                    selected_andros: androsLabels()[data.selectedAndros],
                    selected_pack: travelPackLabels()[data.selectedTravelPack],
                    selected_activities: activitiesText,
                    selected_insurance: data.hasInsurance ? t('estimator_yes') : t('estimator_no'),
                    estimated_total: formatEuro(data.generousTotal)
                });
                mailStatus.textContent = t('estimator_mail_success');
                mailForm.reset();
                updateEstimate();
            } catch (err) {
                mailStatus.textContent = t('estimator_mail_error');
                console.error('Estimator EmailJS error:', err);
            } finally {
                sendBtn.disabled = false;
                sendBtn.textContent = t('estimator_send_btn');
            }
        });

        document.addEventListener('i18n:updated', () => {
            toggle.textContent = panel.hidden ? t('estimator_toggle_open') : t('estimator_toggle_close');
            sendBtn.textContent = t('estimator_send_btn');
            if (!mailStatus.textContent) {
                mailStatus.textContent = '';
            }
            updateEstimate();
        });

        updateEstimate();
    }

    // ═══════════════════════════════════════════
    // EMAILJS CONTACT FORM
    // ═══════════════════════════════════════════
    function initContactForm() {
        const form = document.getElementById('contactForm');
        const status = document.getElementById('formStatus');
        const submitBtn = document.getElementById('contactSubmit');
        if (!form || typeof emailjs === 'undefined') return;

        // ⚠️ REPLACE these three values with your EmailJS credentials
        const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
        const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
        const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';

        emailjs.init(EMAILJS_PUBLIC_KEY);

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.querySelector('.btn__text').textContent = t('contact_sending');
            status.textContent = '';
            status.className = 'contact-form__status';

            try {
                await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
                status.textContent = t('contact_success');
                status.classList.add('contact-form__status--success');
                form.reset();
            } catch (err) {
                status.textContent = t('contact_error');
                status.classList.add('contact-form__status--error');
                console.error('EmailJS error:', err);
            } finally {
                submitBtn.disabled = false;
                submitBtn.querySelector('.btn__text').textContent = t('contact_submit');
            }
        });
    }

})();
