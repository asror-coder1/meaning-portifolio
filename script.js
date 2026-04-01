// Navigatsiya menyusi uchun oddiy effekt
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.padding = "10px 0";
  } else {
    header.style.padding = "20px 0";
  }
});

// Loyihalarga silliq o'tish (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
