// topbar stickness
window.addEventListener("scroll", function () {
  const header = document.querySelector("#header");
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".gallery-carousel", {
    loop: true,
    speed: 600,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    slidesPerView: 1,
    spaceBetween: 20,
    centeredSlides: true,
    watchOverflow: true,
    breakpoints: {
      576: { slidesPerView: 2, centeredSlides: false },
      768: { slidesPerView: 3, centeredSlides: false },
      992: { slidesPerView: 4, centeredSlides: false },
      1200: { slidesPerView: 5, centeredSlides: false },
    },
  });

  // Optional: pause on hover
  const gallery = document.querySelector(".gallery-carousel");
  gallery.addEventListener("mouseenter", () => swiper.autoplay.stop());
  gallery.addEventListener("mouseleave", () => swiper.autoplay.start());
});
/**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Countdown timer
   */
  function updateCountDown(countDownItem) {
    const timeleft = new Date(countDownItem.getAttribute('data-count')).getTime() - new Date().getTime();

    const days = Math.floor(timeleft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeleft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeleft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeleft % (1000 * 60)) / 1000);

    const daysElement = countDownItem.querySelector('.count-days');
    const hoursElement = countDownItem.querySelector('.count-hours');
    const minutesElement = countDownItem.querySelector('.count-minutes');
    const secondsElement = countDownItem.querySelector('.count-seconds');

    if (daysElement) daysElement.innerHTML = days;
    if (hoursElement) hoursElement.innerHTML = hours;
    if (minutesElement) minutesElement.innerHTML = minutes;
    if (secondsElement) secondsElement.innerHTML = seconds;

  }

  document.querySelectorAll('.countdown').forEach(function(countDownItem) {
    updateCountDown(countDownItem);
    setInterval(function() {
      updateCountDown(countDownItem);
    }, 1000);
  });

