document.addEventListener('DOMContentLoaded', function() {
    const carouselSlides = document.querySelector('.carousel-slides');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const prevBtn = document.querySelector('.carousel-control.prev');
    const nextBtn = document.querySelector('.carousel-control.next');
    
    // Sample makeup looks data - replace with your own images and descriptions
    const makeupLooks = [
        {
            image: 'colorful.JPG',
            title: 'Colorful Fantasy',
            description: 'Playful and creative use of colors'
        },
        {
            image: 'everyday.jpg',
            title: 'Natural Day Look',
            description: 'Soft and subtle makeup for everyday wear'
        },
        {
            image: 'evening_glam.JPG',
            title: 'Evening Glam',
            description: 'Dramatic smoky eyes'
        },
        {
            image: 'cute_glam.jpg',
            title: 'Cute Girlie',
            description: 'Clean girl makeup, with a bit of bush blindness'
        },
        {
            image: 'corporate.JPG',
            title: 'Professional Chic',
            description: 'Polished look for the workplace'
        },
        {
            image: 'simplenfun.jpg',
            title: 'Simple and Fun',
            description: 'Birthday, Photoshoots'
        }
    ];
    
    let currentSlide = 0;
    
    // Initialize carousel with slides
    function initCarousel() {
        // Clear any existing content
        carouselSlides.innerHTML = '';
        indicatorsContainer.innerHTML = '';
        
        // Create slides and indicators
        makeupLooks.forEach((look, index) => {
            // Create slide element
            const slide = document.createElement('div');
            slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
            slide.innerHTML = `
                <img src="${look.image}" alt="${look.title}" class="carousel-image">
                <div class="carousel-caption">
                    <h3 class="carousel-title">${look.title}</h3>
                    <p class="carousel-description">${look.description}</p>
                </div>
            `;
            carouselSlides.appendChild(slide);
            
            // Create indicator
            const indicator = document.createElement('div');
            indicator.className = `carousel-indicator ${index === 0 ? 'active' : ''}`;
            indicator.dataset.index = index;
            indicator.addEventListener('click', () => goToSlide(index));
            indicatorsContainer.appendChild(indicator);
        });
        
        updateCarousel();
    }
    
    // Go to specific slide
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }
    
    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % makeupLooks.length;
        updateCarousel();
    }
    
    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + makeupLooks.length) % makeupLooks.length;
        updateCarousel();
    }
    
    // Update carousel display
    function updateCarousel() {
        // Update slide position
        carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update active indicator
        document.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Event listeners for controls
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });
    
    // Auto-play (optional)
    let autoplayInterval = setInterval(nextSlide, 5000);
    
    // Pause autoplay when hovering over carousel
    const carousel = document.querySelector('.carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
    carousel.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    });
    
    // Initialize the carousel
    initCarousel();
});