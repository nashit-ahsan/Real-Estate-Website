var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  grabCursor: true,
  breakpoints: {
    1024: { // Desktop
      slidesPerView: 3,
      spaceBetween: 30,
    },
    768: { // Tablet
      slidesPerView: 2,
      spaceBetween: 20,
    },
    0: { // Mobile (anything below 768px)
      slidesPerView: 1,
      spaceBetween: 10,
    },
  },
});
