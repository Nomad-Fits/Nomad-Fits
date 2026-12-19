const toggle = document.getElementById("menu-toggle");
const links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });
}
if (typeof updateCartCount === "function") {
  updateCartCount();
}

const newsletter = document.getElementById("newsletter-form");
if (newsletter) {
  newsletter.addEventListener("submit", (e) => {
    e.preventDefault();
    newsletter.reset();
    alert("Thanks for subscribing!");
  });
}
