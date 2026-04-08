document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve so animation only happens once per refresh
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll('.fade-up, .reveal-text');
    
    // Initial hero animations immediate trigger
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .reveal-text');
        heroElements.forEach(el => el.classList.add('visible'));
    }, 150); // slight delay for aesthetic

    // Observe rest of elements
    animateElements.forEach(el => {
        // Skip hero elements as they were manually triggered
        if (!el.closest('.hero')) {
            observer.observe(el);
        }
    });

    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    // Navbar hide smoothly triggered on scroll
    window.addEventListener('scroll', () => {
        // Navbar Hide/Show
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            // Scroll down: hide navbar
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up: show navbar
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        if (mobileMenu.classList.contains('open')) {
            document.body.style.overflow = 'hidden'; // prevent scroll
            document.body.classList.add('inverted'); // Invert theme
        } else {
            document.body.style.overflow = '';
            document.body.classList.remove('inverted');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
            document.body.classList.remove('inverted');
        });
    });

    // Smooth scroll for nav links mapping to sections
    const links = document.querySelectorAll('.nav-links a, .mobile-link');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = e.currentTarget.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetElem = document.querySelector(targetId);
                if (targetElem) {
                    targetElem.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Custom Cursor tracking
    const customCursor = document.querySelector('.custom-cursor');
    if (customCursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        }, { passive: true });

        const pCards = document.querySelectorAll('.project-card');
        pCards.forEach(card => {
            card.addEventListener('mouseenter', () => customCursor.classList.add('hover-view'));
            card.addEventListener('mouseleave', () => customCursor.classList.remove('hover-view'));
        });

        const activeElements = document.querySelectorAll('a, button, .logo');
        activeElements.forEach(el => {
            el.addEventListener('mouseenter', () => customCursor.classList.add('hover-link'));
            el.addEventListener('mouseleave', () => customCursor.classList.remove('hover-link'));
        });
    }
});
