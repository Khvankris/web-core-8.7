let swiper;

function initSwiper() {
  if (window.innerWidth <= 767) {
    if (!swiper) {
      swiper = new Swiper(".swiper", {
        direction: "horizontal",
        slidesPerView: 3,
        spaceBetween: 15,
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
      });
    }
  } else {
    if (swiper) {
      swiper.destroy(true, true);
      swiper = undefined;
    }
  }
}

initSwiper();

window.addEventListener("resize", initSwiper);

const card = document.querySelectorAll(".brand__card");
const button = document.querySelector(".companies__button");
const text = document.querySelector(".button-text");
const arrow = document.querySelector(".button-arrow");

button.addEventListener("click", function () {
  card.forEach((item) => {
    item.classList.toggle("show");
  });

  const isShown = card[0].classList.contains("show");

  if (isShown) {
    text.textContent = "Скрыть";
    arrow.classList.add("active");
  } else {
    text.textContent = "Показать все";
    arrow.classList.remove("active");
  }
});
