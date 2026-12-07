/* ========================================
   1. MOBILE NAVIGATION MENU
======================================== */

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {

    navLinks.classList.toggle('active');

    const isOpen = navLinks.classList.contains('active');

    menuToggle.setAttribute('aria-expanded', isOpen);

});

/* ========================================
   2. CLOSE MENU AFTER CLICKING A LINK
======================================== */

const navItems = navLinks.querySelectorAll('a');

navItems.forEach((link) => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');

    });

});

/* ========================================
   3. CINEMATIC HERO SLIDESHOW
======================================== */

const heroSlides = document.querySelectorAll('.hero-slide');
const heroIndicators = document.querySelectorAll('.indicator');

let currentSlide = 0;
let heroTimer;

function showHeroSlide(index) {

    heroSlides.forEach((slide) => {
        slide.classList.remove('active');
    });

    heroIndicators.forEach((indicator) => {
        indicator.classList.remove('active');
    });

    heroSlides[index].classList.add('active');
    heroIndicators[index].classList.add('active');

    currentSlide = index;

}

function nextHeroSlide() {

    let nextIndex = (currentSlide + 1) % heroSlides.length;

    showHeroSlide(nextIndex);

}

function startHeroSlideshow() {

    heroTimer = setInterval(nextHeroSlide, 6000);

}

function resetHeroSlideshow() {

    clearInterval(heroTimer);

    startHeroSlideshow();

}


// CLICKABLE SLIDE INDICATORS

heroIndicators.forEach((indicator, index) => {

    indicator.addEventListener('click', () => {

        showHeroSlide(index);

        resetHeroSlideshow();

    });

});


// START SLIDESHOW

if (heroSlides.length > 0) {

    showHeroSlide(0);

    startHeroSlideshow();

}

/* ========================================
   5. ABOUT SECTION SCROLL ANIMATION
======================================== */

const aboutSection = document.querySelector('.about');
const aboutVisual = document.querySelector('.about-visual');
const aboutContent = document.querySelector('.about-content');

if (aboutSection && aboutVisual && aboutContent) {

    const aboutObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                aboutVisual.classList.add('about-visible');
                aboutContent.classList.add('about-visible');

                aboutObserver.unobserve(aboutSection);

            }

        });

    }, {
        threshold: 0.2
    });

    aboutObserver.observe(aboutSection);

}

/* ========================================
   6. WEBSITE SCROLL REVEAL
======================================== */

const revealElements = document.querySelectorAll(
    '.section-heading, .service-card, .why-card, ' +
    '.expertise-card, .industry-card, .project-card, ' +
    '.process-card, .result-card, .testimonial-card, ' +
    '.faq-item'
);

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('reveal-visible');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach((element) => {

    element.classList.add('reveal-element');

    revealObserver.observe(element);

});

