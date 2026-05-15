document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for scroll reveal animations
    const revealElements = document.querySelectorAll(".reveal");
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 2. Safe, simple image parallax effect
    const parallaxImages = document.querySelectorAll('.parallax-img');
    
    // We use requestAnimationFrame for smooth performance
    let ticking = false;
    
    function updateParallax() {
        let scrollY = window.scrollY;
        
        parallaxImages.forEach(img => {
            const speed = img.getAttribute('data-speed') || 0.1;
            // Shift the image up by a fraction of the scroll distance to create depth
            const yPos = -(scrollY * speed);
            img.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
    
    // Initial call to set positions immediately
    updateParallax();
});
