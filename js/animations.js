/**
 * animations.js
 * GSAP ScrollTrigger animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // Wait for GSAP to be available
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('GSAP or ScrollTrigger not loaded');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);
    
    initRevealAnimations();
    initProcessAnimation();
    initProjectAnimations();
});

function initRevealAnimations() {
    // Fade Up Elements
    const fadeUpElements = document.querySelectorAll('.reveal-up');
    fadeUpElements.forEach(el => {
        gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Simple Fade Elements
    const fadeElements = document.querySelectorAll('.reveal-fade');
    fadeElements.forEach(el => {
        gsap.to(el, {
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    });
}

function initProcessAnimation() {
    const processSteps = document.querySelectorAll('.process-step');
    const progressLine = document.querySelector('.process-progress-line');
    
    if (processSteps.length === 0 || !progressLine) return;

    // We can animate the pseudo-element 'after' using CSS variables or custom properties with GSAP,
    // but the simplest way is to animate the line width based on scroll position within the section.
    
    // Animate line width
    gsap.fromTo(progressLine, 
        { '--progress': 0 },
        {
            '--progress': 100,
            scrollTrigger: {
                trigger: '.process-track',
                start: 'top 60%',
                end: 'bottom 60%',
                scrub: 1,
                onUpdate: self => {
                    progressLine.style.setProperty('--progress', self.progress * 100 + '%');
                    progressLine.style.width = self.progress * 100 + '%';
                    
                    // Activate steps based on progress
                    const stepThreshold = 1 / (processSteps.length - 1);
                    processSteps.forEach((step, index) => {
                        if (self.progress >= index * stepThreshold - 0.05) {
                            step.classList.add('active');
                        } else {
                            step.classList.remove('active');
                        }
                    });
                }
            }
        }
    );
}

function initProjectAnimations() {
    // Example of parallax on project images
    const projectImages = document.querySelectorAll('.project-img');
    
    projectImages.forEach(img => {
        gsap.to(img, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: img.closest('.project-item'),
                start: "top bottom",
                end: "bottom top",
                scrub: true
            } 
        });
    });
}
