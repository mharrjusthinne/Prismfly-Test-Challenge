/**
 * Destinations Slider
 *
 * Mobile  (< 1024px) : Slick carousel with dots, no arrows
 * Desktop (>= 1024px): All slides stacked as full-width rows — Slick is destroyed
 *
 * A debounced resize listener handles switching between the two modes.
 */

const BREAKPOINT = 1024;

$(document).ready(function () {
  const $slider = $('.destinations__slider');

  function initSlider() {
    $slider.slick({
      dots: true,
      arrows: false,
      slidesToShow: 1,
      slidesToScroll: 1,
      adaptiveHeight: true,
      speed: 400,
      cssEase: 'ease-in-out',
      mobileFirst: true,
    });
  }

  function destroySlider() {
    if ($slider.hasClass('slick-initialized')) {
      $slider.slick('unslick');
    }
  }

  function handleResize() {
    const isMobile = $(window).width() < BREAKPOINT;
    const isInitialised = $slider.hasClass('slick-initialized');

    if (isMobile && !isInitialised) {
      initSlider();
    } else if (!isMobile && isInitialised) {
      destroySlider();
    }
  }

  // Run on page load
  handleResize();

  // Re-evaluate on resize (debounced)
  let resizeTimer;
  $(window).on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 150);
  });
});
