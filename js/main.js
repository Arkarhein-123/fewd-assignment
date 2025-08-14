document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            mainNav.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });

    // Header scroll effect
    const header = document.querySelector('.main-header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // Slideshow functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;

    // Initialize slideshow
    function initSlideshow() {
        if (slides.length > 0) {
            showSlide(currentSlide);
            // Auto-advance slides every 5 seconds
            setInterval(nextSlide, 5000);
        }
    }

    // Show specific slide
    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Show current slide and activate corresponding dot
        slides[index].classList.add('active');
        if (dots.length > 0) {
            dots[index].classList.add('active');
        }

        currentSlide = index;
    }

    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    // Navigation buttons
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    window.showNotification = function(message) {
        const notification = document.createElement('div');
        notification.className = 'notification'; // This class will be styled
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show'); // Start fade out
            setTimeout(() => {
                notification.remove(); 
            }, 300); 
        }, 1500); 
    };


    // Welcome modal
    const welcomeModal = document.getElementById('welcome-modal');
    const closeModal = document.querySelector('.close-modal');
    const welcomeForm = document.getElementById('welcome-form');

    if (welcomeModal && !localStorage.getItem('welcomeShown')) {
        setTimeout(() => {
            welcomeModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 2000);

        localStorage.setItem('welcomeShown', 'true');
    }

    if (closeModal) {
        closeModal.addEventListener('click', function() {
            welcomeModal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    if (welcomeModal) {
        welcomeModal.addEventListener('click', function(e) {
            if (e.target === welcomeModal) {
                welcomeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    if (welcomeForm) {
        welcomeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;

            if (email && email.includes('@') && email.includes('.')) {
                window.showNotification('Thank you! Check your email for a 15% discount code.');
                welcomeModal.classList.remove('active');
                document.body.style.overflow = '';
                this.reset();
            } else {
                window.showNotification('Please enter a valid email address.');
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Global Cart Count Update Function ---
    window.updateCartCount = function() {
        const cartCountSpan = document.getElementById('cart-count');
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

        if (cartCountSpan) {
            cartCountSpan.textContent = totalItems;
        } else {
            console.warn("Element with ID 'cart-count' not found in the DOM.");
        }
    };

    // Initial update of cart count when any page loads
    updateCartCount();

    // Initialize components (only if they exist on the page)
    if (slides.length > 0) {
        initSlideshow();
    }

    // Add animation on scroll
    const animateOnScroll = function() {
        // Added '.offer-card' to the selector
        const elements = document.querySelectorAll('.featured-item, .about-content, .about-image, .testimonial, .coffee-item, .equipment-item, .category-card, .offer-card');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;

            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    document.querySelectorAll('.featured-item, .about-content, .about-image, .testimonial, .coffee-item, .equipment-item, .category-card, .offer-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Run once on load and then on scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll);
});