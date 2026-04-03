document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.mdlherodesktop');

    if (heroSection) {
        const swiperContainer = heroSection.querySelector('.swiper');
        
        // Inicializamos Swiper
        const swiper = new Swiper(swiperContainer, {
            loop: true, // Infinito
            speed: 800, // Velocidad de transición
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: heroSection.querySelector('.swiper-button-next'),
                prevEl: heroSection.querySelector('.swiper-button-prev'),
            },
        });
    }
});