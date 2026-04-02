AOS.init({ duration: 1000, once: true });

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 25,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: { slidesPerView: 2 },
    1100: { slidesPerView: 3 },
  },
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");

    if (targetId === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const header = document.querySelector(".main-header");
      const headerHeight = header.offsetHeight;
      const targetPosition =
        targetElement.getBoundingClientRect().top + window.pageYOffset;

      window.scrollTo({
        top: targetPosition - headerHeight + 5,
        behavior: "smooth",
      });
    }
  });
});

window.addEventListener("scroll", function () {
  const header = document.querySelector(".main-header");
  const logo = document.getElementById("mainLogo");

  if (window.scrollY > 50) {
    header.classList.add("header-scrolled");
  } else {
    header.classList.remove("header-scrolled");
  }
});
