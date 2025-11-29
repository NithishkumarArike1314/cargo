document.addEventListener('DOMContentLoaded', function() {
    const primaryButton = document.querySelector('.btn-primary.btn-hero');
    
    // Add pulse animation to primary CTA button
    setInterval(() => {
        primaryButton.style.transform = 'scale(1.03)';
        setTimeout(() => {
            primaryButton.style.transform = 'scale(1)';
        }, 600);
    }, 4000);
    
    // Add click events for buttons
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            if (this.classList.contains('btn-secondary')) {
                alert('Redirecting to our case studies showcasing 22% average cost reduction for clients.');
            } else {
                alert('Thank you for your interest! Our logistics expert will contact you within 24 hours for your free assessment.');
            }
        });
    });
    
    // Mobile menu toggle
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', function() {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .trust-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const serviceCards = document.querySelectorAll('.service-card');
    const trustItems = document.querySelectorAll('.trust-item');
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    trustItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    // Initial check
    animateOnScroll();
});