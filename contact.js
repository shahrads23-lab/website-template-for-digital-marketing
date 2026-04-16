// Register GSAP ScrollTrigger plugin for scroll-based animations
gsap.registerPlugin(ScrollTrigger);

// Animate contact cards when they come into view
gsap.utils.toArray('.contact-card').forEach((card, i) => {
    gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%',
        }
    });
});

// Handle form submission with validation
function handleSubmit(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic form validation
    if (!firstName || !lastName || !email || !message) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address', 'error');
        return;
    }

    // Show loading state on submit button
    const btn = document.getElementById('submitBtn');
    const originalContent = btn.innerHTML;
    btn.innerHTML = '<svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sending...';
    btn.disabled = true;

    // Simulate form submission delay
    setTimeout(() => {
        showToast(`Thank you ${firstName}! We'll be in touch soon.`, 'success');
        btn.innerHTML = originalContent;
        btn.disabled = false;
        document.getElementById('contactForm').reset();
    }, 1500);
}

// Email validation helper function
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Display toast notification for user feedback
function showToast(message, type) {
    const toast = document.getElementById('toast');
    toast.querySelector('span').textContent = message;

    // Style toast based on message type
    if (type === 'error') {
        toast.style.borderColor = '#ef4444';
        toast.querySelector('svg').classList.add('text-red-400');
        toast.querySelector('svg').classList.remove('text-cyan-400');
    } else {
        toast.style.borderColor = '#00f0ff';
        toast.querySelector('svg').classList.remove('text-red-400');
        toast.querySelector('svg').classList.add('text-cyan-400');
    }

    // Show and auto-hide toast
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}