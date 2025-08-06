const hamburger = document.getElementById("hamburger");
const navbarNav = document.getElementById("navbarNav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navbarNav.classList.toggle("active");
});

document.addEventListener("click", (event) => {
  const isClickInsideNav = navbarNav.contains(event.target);
  const isClickOnHamburger = hamburger.contains(event.target);

  if (
    !isClickInsideNav &&
    !isClickOnHamburger &&
    navbarNav.classList.contains("active")
  ) {
    hamburger.classList.remove("active");
    navbarNav.classList.remove("active");
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768 && navbarNav.classList.contains("active")) {
    hamburger.classList.remove("active");
    navbarNav.classList.remove("active");
  }
});
