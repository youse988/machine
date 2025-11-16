// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU TOGGLE =====
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });
}

// ===== TWINKLE STARS GENERATION =====
const twinkleContainer = document.querySelector('.twinkle-container');
if (twinkleContainer) {
    for (let i = 0; i < 20; i++) {
        const twinkle = document.createElement('div');
        twinkle.classList.add('twinkle');
        twinkle.style.left = `${Math.random() * 100}%`;
        twinkle.style.top = `${Math.random() * 100}%`;
        twinkle.style.animationDelay = `${Math.random() * 2}s`;
        twinkleContainer.appendChild(twinkle);
    }
}

// ===== 3D MACHINE PARALLAX EFFECT =====
const machine3d = document.getElementById('machine3d');
if (machine3d) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        
        machine3d.style.transform = `translate(-50%, -50%) rotateX(${y * 10}deg) rotateY(${x * 10}deg) translateZ(50px)`;
    });
}

// ===== FLOATING ELEMENTS AROUND MACHINE =====
const floatingElements = document.querySelector('.floating-elements');
if (floatingElements) {
    for (let i = 0; i < 8; i++) {
        const element = document.createElement('div');
        element.style.position = 'absolute';
        element.style.width = '48px';
        element.style.height = '48px';
        element.style.background = 'rgba(26, 26, 26, 0.2)';
        element.style.borderRadius = '8px';
        element.style.backdropFilter = 'blur(10px)';
        element.style.top = '50%';
        element.style.left = '50%';
        element.style.transform = `translateZ(${50 + i * 20}px) rotateY(${i * 45}deg) translateX(200px)`;
        element.style.animation = `float ${3 + i * 0.5}s ease-in-out infinite`;
        element.style.animationDelay = `${i * 0.2}s`;
        floatingElements.appendChild(element);
    }
}

// ===== PRODUCT CARDS 3D EFFECT =====
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) translateZ(20px) rotateX(5deg)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) translateZ(0)';
    });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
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

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.product-card, .section-header, .footer-column').forEach(el => {
    observer.observe(el);
});

// ===== FORM HANDLING (for contact page) =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Show success message
        showToast('Message envoyé avec succès! Nous vous répondrons sous 24h.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: var(--radius);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Add toast animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ===== FILTER FUNCTIONALITY (for products page) =====
const filterButtons = document.querySelectorAll('.filter-btn');
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Get filter category
            const category = button.dataset.filter;
            
            // Filter products
            const products = document.querySelectorAll('.product-card');
            products.forEach(product => {
                if (category === 'all' || product.dataset.category === category) {
                    product.style.display = 'block';
                    product.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });
}

// ===== ACTIVE NAV LINK BASED ON CURRENT PAGE =====
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
        link.classList.add('active');
    }
});

// ===== CONTACT INFO CARDS HOVER EFFECT =====
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) translateZ(20px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) translateZ(0)';
    });
});

// ===== TIMELINE SCROLL ANIMATION (for about page) =====
const timelineItems = document.querySelectorAll('.timeline-item');
if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.2 });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}
