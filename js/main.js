document.addEventListener("DOMContentLoaded", () => {
  // --- HERO SWIPER ---
  const heroSection = document.querySelector(".mdlherodesktop");
  if (heroSection) {
    const swiperContainer = heroSection.querySelector(".swiper");
    new Swiper(swiperContainer, {
      loop: true,
      speed: 800,
      autoplay: { delay: 5000, disableOnInteraction: false },
      navigation: {
        nextEl: heroSection.querySelector(".swiper-button-next"),
        prevEl: heroSection.querySelector(".swiper-button-prev"),
      },
    });
  }

  // --- SEO SCROLLYTELLING ---
  const seoSection = document.querySelector(".mdlseodesktop");
  let animacionIniciada = false;

  if (seoSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animacionIniciada) {
            seoSection.classList.add("is-animated");
            animacionIniciada = true;
          }
        });
      },
      { threshold: 0.1 },
    );

    observer.observe(seoSection);

    window.addEventListener("scroll", () => {
      if (window.innerWidth <= 768 && animacionIniciada) {
        const rect = seoSection.getBoundingClientRect();
        const totalHeight = seoSection.offsetHeight;
        const viewportHeight = window.innerHeight;

        // Calculamos el progreso del scroll dentro de la sección
        // rect.top va de 0 (cuando llega al top) a -(totalHeight - viewportHeight)
        let progress = -rect.top / (totalHeight - viewportHeight);
        progress = Math.max(0, Math.min(1, progress));

        updateScrollytelling(progress);
      }
    });
  }

  function updateScrollytelling(progress) {
    const bar = document.querySelector(".progress-bar");
    const phrases = document.querySelectorAll(".frases-wrapper .main-text");

    if (bar) {
      bar.style.width = `${progress * 100}%`;
    }

    if (phrases.length > 0) {
      const phraseIndex = Math.floor(progress * phrases.length);
      const safeIndex = Math.min(phrases.length - 1, phraseIndex);

      phrases.forEach((p, idx) => {
        if (idx === safeIndex) {
          p.classList.add("active");
        } else {
          p.classList.remove("active");
        }
      });
    }
  }
});
