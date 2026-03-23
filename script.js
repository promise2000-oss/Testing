// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

document.querySelectorAll('.apartment-card, .service-card, .feature-card, .testimonial-card').forEach(card => {
    observer.observe(card);
});

// Add CSS for scroll animations
const style = document.createElement('style');
style.textContent = `
    .apartment-card, .service-card, .feature-card, .testimonial-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .apartment-card.animate, .service-card.animate, .feature-card.animate, .testimonial-card.animate {
        opacity: 1;
        transform: translateY(0);
    }
    
    .apartment-card:nth-child(2), .service-card:nth-child(2), .feature-card:nth-child(2), .testimonial-card:nth-child(2) {
        transition-delay: 0.1s;
    }
    
    .apartment-card:nth-child(3), .service-card:nth-child(3), .feature-card:nth-child(3), .testimonial-card:nth-child(3) {
        transition-delay: 0.2s;
    }
`;
document.head.appendChild(style);
