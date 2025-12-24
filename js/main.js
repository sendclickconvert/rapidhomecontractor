// MICROSITE SCRIPTS

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.main-nav') && navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Form validation
document.querySelectorAll('.lead-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        const phone = form.querySelector('input[type="tel"]');
        if (phone && phone.value) {
            // Basic phone validation
            const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
            if (!phoneRegex.test(phone.value)) {
                e.preventDefault();
                alert('Please enter a valid phone number');
                phone.focus();
            }
        }
    });
});

// Track outbound clicks
document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function() {
        if (window.plausible) {
            const type = this.href.startsWith('tel:') ? 'phone_click' : 'email_click';
            plausible(type, { props: { page: window.location.pathname }});
        }
    });
});

console.log('Microsite scripts loaded');
