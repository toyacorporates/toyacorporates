
// Navigation JavaScript
document.addEventListener('DOMContentLoaded', function () {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    let isMobileMenuOpen = false;
    let isScrolled = false;
    let ticking = false;
    let currentPage = 'home';

    // Handle scroll effect
    function handleScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.scrollY > 10;
                if (scrolled !== isScrolled) {
                    isScrolled = scrolled;
                    if (scrolled) {
                        navbar.classList.add('scrolled');
                    } else {
                        navbar.classList.remove('scrolled');
                    }
                }
                ticking = false;
            });
            ticking = true;
        }
    }

    // Toggle mobile menu
    function toggleMobileMenu() {
        isMobileMenuOpen = !isMobileMenuOpen;
        hamburger.classList.toggle('active', isMobileMenuOpen);
        mobileMenu.classList.toggle('active', isMobileMenuOpen);
        mobileOverlay.classList.toggle('active', isMobileMenuOpen);

        // Prevent body scrolling when menu is open
        document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    }

    // Handle link clicks
    function handleLinkClick(e, page) {
        e.preventDefault();

        const target = document.getElementById(page);
        if (!target) return;

        const yOffset = -84; // must match --navbar-height
        const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;

        window.scrollTo({ top: y, behavior: 'smooth' });

        setActivePage(page);

        if (isMobileMenuOpen) {
            toggleMobileMenu();
        }
    }

    // Set active page
    function setActivePage(page) {
        // Remove active class from all links
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });

        mobileLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === page) {
                link.classList.add('active');
            }
        });

        currentPage = page;

        // Close mobile menu if open
        if (isMobileMenuOpen) {
            mobileMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
            isMobileMenuOpen = false;
        }
    }

    // Set up event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });

    hamburger.addEventListener('click', toggleMobileMenu);
    mobileOverlay.addEventListener('click', toggleMobileMenu);

    // Add click listeners to desktop nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            handleLinkClick(e, link.dataset.page);
        });
    });

    // Add click listeners to mobile nav links
    mobileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            handleLinkClick(e, link.dataset.page);
        });
    });

    // Set initial active page
    setActivePage('home');

    // Initialize scroll state
    handleScroll();
});
/* ================================
   MOBILE DROPDOWN TOGGLE (FIXED)
================================ */

document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function (e) {
        e.stopPropagation(); // prevent menu close

        const parent = this.closest('.has-dropdown');

        document.querySelectorAll('.has-dropdown').forEach(item => {
            if (item !== parent) item.classList.remove('active');
        });

        parent.classList.toggle('active');
    });
});
