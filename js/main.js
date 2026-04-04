document.addEventListener("DOMContentLoaded", () => {
  // --- MÓDULO HERO (SLIDER) ---
  const heroSection = document.querySelector(".mdlherodesktop");
  if (heroSection) {
    const swiperContainer = heroSection.querySelector(".swiper");
    const slides = swiperContainer.querySelectorAll(".swiperslide");

    if (slides.length > 1) {
      new Swiper(swiperContainer, {
        wrapperClass: "swiperwrapper",
        slideClass: "swiperslide",
        loop: true,
        speed: 800,
        autoplay: { delay: 5000, disableOnInteraction: false },
        navigation: {
          nextEl: heroSection.querySelector(".swiperbuttonnext"),
          prevEl: heroSection.querySelector(".swiperbuttonprev"),
        },
      });
    } else {
      const arrows = heroSection.querySelector(".flechasnavegacion");
      if (arrows) arrows.style.display = "none";
    }
  }

  // --- MÓDULO SEO SCROLLYTELLING ---
  const seoSection = document.querySelector(".mdlseodesktop");
  let animacionIniciada = false;

  if (seoSection) {
    const esMovil = window.innerWidth <= 768;
    const threshValue = esMovil ? 0.1 : 0.9;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio > threshValue && !animacionIniciada) {
            // Espera de 1.5 segundos (la mitad)
            setTimeout(() => {
              seoSection.classList.add("isanimated");
              animacionIniciada = true;
            }, 1500);
          }
        });
      },
      { threshold: [0, 0.1, 0.9] },
    );

    observer.observe(seoSection);

    window.addEventListener("scroll", () => {
      if (window.innerWidth <= 768 && animacionIniciada) {
        const rect = seoSection.getBoundingClientRect();
        const totalHeight = seoSection.offsetHeight;
        const viewportHeight = window.innerHeight;

        let progress = -rect.top / (totalHeight - viewportHeight);
        progress = Math.max(0, Math.min(1, progress));

        updateScrollytelling(seoSection, progress);
      }
    });
  }

  function updateScrollytelling(section, progress) {
    const bar = section.querySelector(".progressbar");
    const phrases = section.querySelectorAll(".fraseswrapper .maintext");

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
