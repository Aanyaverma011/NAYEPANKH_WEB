// Global Handler Module for Layout Elements
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const header = document.querySelector('header');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Scroll Observer for header layout shifts
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('sticky-header-active');
        } else {
            header.classList.remove('sticky-header-active');
        }
    });
});