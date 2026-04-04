document.addEventListener("DOMContentLoaded", () => {
  const seoSection = document.querySelector(".mdlseodesktop");
  let animacionIniciada = false;

  window.addEventListener("scroll", () => {
    // Calculamos si el usuario ha llegado al final de la página
    const scrollH = document.documentElement.scrollHeight;
    const scrollPos = window.innerHeight + window.scrollY;

    // Si el usuario llega al final (con un margen de 5px)
    if (!animacionIniciada && scrollH - scrollPos <= 5) {
      if (seoSection) {
        seoSection.classList.add("is-animated");
        animacionIniciada = true;

        // Si es móvil, arrancar la lógica de las frases y la barra
        if (window.innerWidth <= 768) {
          iniciarSecuenciaFrases();
        }
      }
    }
  });

  function iniciarSecuenciaFrases() {
    const frases = document.querySelectorAll(".frases-wrapper .main-text");
    const barra = document.querySelector(".progress-bar");
    let indiceActual = 0;
    const tiempoPorFrase = 2500;

    function cambiarFrase() {
      if (indiceActual < frases.length) {
        frases.forEach((f) => f.classList.remove("active"));
        frases[indiceActual].classList.add("active");

        if (barra) {
          barra.style.transition = "none";
          barra.style.width = "0%";
          setTimeout(() => {
            barra.style.transition = `width ${tiempoPorFrase}ms linear`;
            barra.style.width = "100%";
          }, 50);
        }

        indiceActual++;
        setTimeout(cambiarFrase, tiempoPorFrase + 100);
      }
    }

    // Pequeño delay para que la explosión de la máscara ocurra primero
    setTimeout(cambiarFrase, 1200);
  }
});
