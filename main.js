document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Hero Background Animation
    const totalFrames = 99;
    let currentFrame = 1;
    const heroImage = document.getElementById('hero-bg-img');
    const preloadedImages = [];

    // Preload all frames for smooth playback
    for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const frameStr = i.toString().padStart(3, '0');
        img.src = `ezgif-frame-${frameStr}.png`;
        preloadedImages.push(img);
    }

    // Playback interval (adjust for speed: larger number = slower, calmer animation)
    const frameInterval = 80; 

    function animateHero() {
        currentFrame++;
        if (currentFrame > totalFrames) {
            currentFrame = 1;
        }
        if (heroImage && preloadedImages[currentFrame - 1]) {
            heroImage.src = preloadedImages[currentFrame - 1].src;
        }
    }

    // Start background animation
    if (heroImage) {
        setInterval(animateHero, frameInterval);
    }

    // 2. Navigation Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }

    // 4. Scroll Reveal Animations (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal, .fade-in-up');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Initial check for elements in view on page load
    setTimeout(() => {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) heroContent.classList.add('active');
    }, 100);

    // 5. Testimonial Slider
    const sliderContainer = document.getElementById('testimonialSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (sliderContainer && prevBtn && nextBtn) {
        const cards = document.querySelectorAll('.testimonial-card');
        const numCards = cards.length;
        let currentIndex = 0;

        function updateSliderPosition() {
            // Because each card is 100% width of the container
            const offset = -currentIndex * 100;
            sliderContainer.style.transform = `translateX(${offset}%)`;
        }

        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % numCards;
            updateSliderPosition();
        });

        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + numCards) % numCards;
            updateSliderPosition();
        });

        // Auto slide
        setInterval(() => {
            currentIndex = (currentIndex + 1) % numCards;
            updateSliderPosition();
        }, 5000); // 5 seconds interval
    }
});
