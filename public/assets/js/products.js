document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar-default");
  if (!navbar) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  }, { passive: true });
});
