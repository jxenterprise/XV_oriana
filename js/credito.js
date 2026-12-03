/* ===========================================================
   PROYECTO: Invitación web · Mis XV años de Oriana Sofía
   Archivo: js/credito.js — lo cargan las 3 páginas (index, generador, 404).
   Qué hace: pausa la animación del crédito "JX Enterprise" (brillo de las
   letras + vaivén del maletín) mientras el pie no está en pantalla, para no
   gastar batería, y la reanuda cuando vuelve a verse. Brillo y maletín se
   pausan con la MISMA clase, así nunca se desincronizan.
   Si este archivo no carga, la animación funciona igual (solo es CSS).
   Depende de: .footer-dev-link y .footer-dev-link--pausa en styles.css.
   Diseño y desarrollo: JX Enterprise.
   =========================================================== */
(function () {
  'use strict';
  var enlaces = document.querySelectorAll('.footer-dev-link');
  if (!enlaces.length || !('IntersectionObserver' in window)) return;

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      e.target.classList.toggle('footer-dev-link--pausa', !e.isIntersecting);
    });
  }, { rootMargin: '80px 0px' });   // reanuda un poco antes de que aparezca

  enlaces.forEach(function (el) { observador.observe(el); });
})();
