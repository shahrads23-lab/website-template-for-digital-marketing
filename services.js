// Register ScrollTrigger for scroll-based animations
gsap.registerPlugin(ScrollTrigger);

// ===== Service Cards Entrance Animation =====
// Each service card slides up into view as the user scrolls to the section
// Cards appear one after another with a staggered timing for a smooth effect
gsap.utils.toArray('.service-card').forEach((card, i) => {
    gsap.from(card, {
        y: 50,                          // Start slightly below
        opacity: 0,                     // Fade in from transparent
        duration: 0.8,                  // Smooth 0.8 second animation
        delay: i * 0.1,                 // Stagger each card by 100ms
        ease: 'power3.out',             // Deceleration easing for natural feel
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',            // Animation starts when card reaches 85% of viewport
        }
    });
});

// ===== Process Cards / Bento Grid Animation =====
// These cards use a bounce-in effect (back easing) for a more playful entrance
// Good for highlighting the step-by-step process or featured items
gsap.utils.toArray('.glass.rounded-2xl.p-6.text-center').forEach((card, i) => {
    gsap.from(card, {
        scale: 0.8,                     // Start at 80% size
        opacity: 0,                     // Invisible initially
        duration: 0.6,                  // Slightly faster than service cards
        delay: i * 0.15,                // Longer stagger for process steps
        ease: 'back.out(1.7)',          // Bouncy easing - feels dynamic
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',            // Same trigger point as service cards
        }
    });
});