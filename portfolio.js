// Register ScrollTrigger plugin for scroll-based animations
gsap.registerPlugin(ScrollTrigger);

// ===== Portfolio Cards Entrance Animation =====
// When each portfolio card enters the viewport, animate it up from below with a staggered delay
// This creates a nice cascade effect as users scroll to the portfolio section
gsap.utils.toArray('.portfolio-card').forEach((card, i) => {
    gsap.from(card, {
        y: 60,                          // Start 60px below its final position
        opacity: 0,                     // Fade in from invisible
        duration: 0.8,                  // Animation lasts 0.8 seconds
        delay: i * 0.1,                 // Each card delays by 100ms for cascade effect
        ease: 'power3.out',             // Smooth easing with deceleration
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',            // Start animation when card is 85% from viewport top
        }
    });
});

// ===== Filter Button Functionality =====
// Allow users to filter portfolio items by category
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active state from all buttons, then activate the clicked one
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Get the selected filter category from data attribute
        const filter = btn.getAttribute('data-filter');

        // Show or hide items based on their category
        portfolioItems.forEach(item => {
            const category = item.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                // Animate item in - scale back to normal and fade in
                gsap.to(item, {
                    scale: 1,
                    opacity: 1,
                    duration: 0.4,
                    display: 'block'
                });
            } else {
                // Animate item out - shrink and fade out
                gsap.to(item, {
                    scale: 0.8,
                    opacity: 0,
                    duration: 0.4,
                    display: 'none'
                });
            }
        });
    });
});