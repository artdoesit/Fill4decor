import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
    const tl = gsap.timeline();

    // Initial Load Animation
    tl.from('.navbar', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    })
        .from('.hero-content', {
            x: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        }, "-=0.5")
        .from('.hero-img', {
            x: -50,
            opacity: 0,
            duration: 1.2,
            ease: 'power4.out'
        }, "-=0.8");

    // Services Scroll Animation
    gsap.from('.service-card', {
        scrollTrigger: {
            trigger: '.services',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.2)'
    });

    // Showcase Scroll Animation
    gsap.from('.showcase-item', {
        scrollTrigger: {
            trigger: '.project-showcase',
            start: 'top 75%'
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out'
    });

    // Portfolio Scroll Animation
    gsap.from('.portfolio-item', {
        scrollTrigger: {
            trigger: '.portfolio',
            start: 'top 75%'
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    });

    // About Office Animation
    gsap.from('.about-office-img', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%'
        },
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        ease: 'power3.out'
    });

    gsap.from('.floating-info', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 50%'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: 'back.out(1.5)'
    });

    // Testimonials Scroll
    gsap.from('.testimonial-card', {
        scrollTrigger: {
            trigger: '.testimonials',
            start: 'top 80%'
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out'
    });

    // Contact Scroll
    gsap.from('.contact-grid > div', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });
}
