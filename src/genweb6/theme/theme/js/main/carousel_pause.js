/*  Botó d'aturar / reprendre el passi automàtic dels carrussels (WAI-ARIA APG
    Carousel; WCAG 2.2.2).

    - El nom del botó alterna «Atura» / «Inicia» (data-label-pause i
      data-label-play al botó). Sense aquests atributs, només canvia la icona.
    - Amb el focus dins del carrusel, el passi s'atura; en sortir, es reprèn si
      l'usuari no l'havia aturat.
    - Amb prefers-reduced-motion: reduce, el passi no s'inicia.

    Bootstrap 5.3 torna a engegar el passi en treure el ratolí de sobre
    (_maybeEnableCycle, segons config.ride): per això, en aturar-lo, es posa
    ride a false; en reprendre'l, es torna a 'carousel'. */
$(document).ready(function() {

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function instance(el) {
    return $.fn.carousel.Constructor.getOrCreateInstance(el);
  }

  function setButton($button, paused) {
    $button.find('.bi')
      .toggleClass('bi-pause-fill', !paused)
      .toggleClass('bi-play-fill', paused);
    var label = $button.attr(paused ? 'data-label-play' : 'data-label-pause');
    if (label) {
      $button.find('.carousel-control-pause-label, .visually-hidden').first().text(label);
    }
  }

  function stop($carousel) {
    var carousel = instance($carousel[0]);
    carousel._config.ride = false;
    carousel.pause();
  }

  function start($carousel) {
    var carousel = instance($carousel[0]);
    carousel._config.ride = 'carousel';
    carousel.cycle();
  }

  $('.carousel-control-pause').each(function() {

    var $button = $(this);
    var $carousel = $button.closest('.carousel');
    if (!$carousel.length) {
      $carousel = $($button.attr('data-bs-target'));
    }
    if (!$carousel.length) {
      return;
    }

    if (reduceMotion) {
      stop($carousel);
      $carousel.addClass('paused');
      setButton($button, true);
    }

    $button.on('click', function() {
      if ($carousel.hasClass('paused')) {
        $carousel.removeClass('paused');
        start($carousel);
        setButton($button, false);
      } else {
        $carousel.addClass('paused');
        stop($carousel);
        setButton($button, true);
      }
    });

    // Focus dins del carrusel: s'atura mentre es navega amb teclat.
    $carousel.on('focusin', function() {
      if (!$carousel.hasClass('paused')) {
        stop($carousel);
      }
    });

    $carousel.on('focusout', function(event) {
      if (!$carousel.hasClass('paused') &&
          !$carousel[0].contains(event.relatedTarget)) {
        start($carousel);
      }
    });

  });

});
