document.addEventListener("DOMContentLoaded", () => {
  const heroSection = document.querySelector(".mdlherodesktop");

  if (heroSection) {
    const swiperContainer = heroSection.querySelector(".swiper");

    // Inicializamos Swiper
    const swiper = new Swiper(swiperContainer, {
      loop: true, // Infinito
      speed: 800, // Velocidad de transición
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: heroSection.querySelector(".swiper-button-next"),
        prevEl: heroSection.querySelector(".swiper-button-prev"),
      },
    });
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio > 0.9) {
        // Quan la secció està gairebé tota visible
        document.querySelector(".mdlseodesktop").classList.add("is-animated");
      } else {
        document
          .querySelector(".mdlseodesktop")
          .classList.remove("is-animated");
      }
    });
  },
  { threshold: [0, 0.9] },
);

observer.observe(document.querySelector(".mdlseodesktop"));
