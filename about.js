// Register GSAP ScrollTrigger plugin for scroll-based animations
gsap.registerPlugin(ScrollTrigger);

// Animate counter elements when they come into view
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: 'power2.out',
        scrollTrigger: {
            trigger: counter,
            start: 'top 80%',
        }
    });
});

// Animate timeline items with staggered entrance
gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.to(item, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: item,
            start: 'top 85%',
        }
    });
});

// Add parallax effect to value cards
gsap.utils.toArray('.value-card').forEach((card, i) => {
    gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
        }
    });
});