// Register ScrollTrigger plugin to enable scroll-triggered animations
gsap.registerPlugin(ScrollTrigger);

// ===== Team Member Cards Entrance Animation =====
// When users scroll to the team section, each card animates into view
// Creates a smooth, professional reveal effect with staggered timing
gsap.utils.toArray('.team-card').forEach((card, i) => {
    gsap.from(card, {
        y: 60,                          // Cards start 60px lower
        opacity: 0,                     // Fade in from invisible
        duration: 0.8,                  // 0.8 second animation
        delay: i * 0.15,                // Each card delays by 150ms for staggered effect
        ease: 'power3.out',             // Natural deceleration easing
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',            // Start when card is 85% down from viewport top
        }
    });
});