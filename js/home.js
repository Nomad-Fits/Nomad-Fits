// Nomad Fits - Home Page JavaScript
document.documentElement.classList.add("js");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("visible");
      revealObserver.unobserve(el);
      // After the animation, remove the classes so the hover lift works again
      setTimeout(() => el.classList.remove("reveal", "visible"), 1400);
    });
  },
  { threshold: 0.15 },
);

function observeReveals(root = document) {
  root.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
}
observeReveals();

const FALLBACK_URL = "https://fakestoreapi.com/products";
const grid = document.getElementById("products-grid");
const statusEl = document.getElementById("products-status");
const categorySelect = document.getElementById("filter-category");
const sortSelect = document.getElementById("filter-sort");

let allProducts = [];

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function loadProducts() {
  try {
    if (typeof getProducts === "function") {
      allProducts = await getProducts();
    } else {
      const res = await fetch(FALLBACK_URL);
      if (!res.ok) throw new Error("Request failed");
      allProducts = await res.json();
    }
    allProducts = allProducts
      .filter(
        (p) =>
          p.category === "men's clothing" || p.category === "women's clothing",
      )
      .slice(0, 12);

    if (allProducts.length === 0) {
      statusEl.textContent = "No products available right now.";
      return;
    }

    fillCategories();
    render();
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = "Could not load products. Please try again later.";
  }
}

function fillCategories() {
  const cats = [...new Set(allProducts.map((p) => p.category))];
  cats.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c.charAt(0).toUpperCase() + c.slice(1);
    categorySelect.appendChild(opt);
  });
}

function render() {
  let list = [...allProducts];

  if (categorySelect.value !== "all") {
    list = list.filter((p) => p.category === categorySelect.value);
  }
  if (sortSelect.value === "low") list.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "high") list.sort((a, b) => b.price - a.price);

  list = list.slice(0, 6);

  grid.innerHTML = list
    .map((p, i) => {
      const rate = p.rating ? p.rating.rate : 4.5;
      const count = p.rating ? p.rating.count : 0;
      const stars =
        "★".repeat(Math.round(rate)) + "☆".repeat(5 - Math.round(rate));
      const badge =
        i === 0
          ? '<span class="badge">New</span>'
          : i === 1
            ? '<span class="badge sale">Sale</span>'
            : "";
      const title = escapeHtml(p.title);
      return `
      <article class="product-card reveal">
        <a class="product-image" href="product-detail.html?id=${p.id}">
          ${badge}
          <img src="${p.image}" alt="${title}" loading="lazy">
        </a>
        <div class="product-info">
          <h3><a href="product-detail.html?id=${p.id}">${title}</a></h3>
          <p class="product-desc">${escapeHtml(p.description)}</p>
          <div class="rating">${stars}<span>(${count})</span></div>
          <div class="product-bottom">
            <span class="price">$${Number(p.price).toFixed(2)}</span>
            <button class="add-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>`;
    })
    .join("");

  // Make the new cards reveal (without this they stay invisible)
  observeReveals(grid);
}

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-btn");
  if (!btn) return;
  if (typeof addToCart !== "function") {
    alert("Cart is not ready yet.");
    return;
  }
  const product = allProducts.find((p) => p.id === Number(btn.dataset.id));
  addToCart(product);
  btn.textContent = "Added ✓";
  setTimeout(() => (btn.textContent = "Add to Cart"), 1200);
});

categorySelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);

loadProducts();
