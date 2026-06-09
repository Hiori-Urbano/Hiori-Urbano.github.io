/**
 * interactions.js
 * Handles UI interactions, tabs, navigation states, etc.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initShowroomTabs();
});

function initNavigation() {
    const nav = document.getElementById('mainNav');
    const toggle = document.querySelector('.mobile-menu-toggle');
    const desktopNav = document.querySelector('.desktop-nav');
    
    // Scroll behavior
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle (simple version for now)
    if (toggle) {
        toggle.addEventListener('click', () => {
            // A more complex implementation would animate the menu open
            desktopNav.style.display = desktopNav.style.display === 'flex' ? 'none' : 'flex';
            if (desktopNav.style.display === 'flex') {
                desktopNav.style.position = 'absolute';
                desktopNav.style.top = '100%';
                desktopNav.style.left = '0';
                desktopNav.style.width = '100%';
                desktopNav.style.background = 'rgba(10, 10, 10, 0.95)';
                desktopNav.style.padding = '24px';
                desktopNav.style.flexDirection = 'column';
                desktopNav.style.alignItems = 'center';
            } else {
                desktopNav.style.display = ''; // Reset
            }
        });
    }
}

function initShowroomTabs() {
    const buttons = document.querySelectorAll('.tab-btn');
    const panes = document.querySelectorAll('.tab-pane');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            buttons.forEach(b => b.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button and target pane
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
}
