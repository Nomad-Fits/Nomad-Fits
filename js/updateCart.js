// Nomad Fits - Update Cart
const listEl = document.getElementById("cart-list");
const emptyEl = document.getElementById("cart-empty");
const layoutEl = document.getElementById("cart-layout");

const money = (n) => `$${n.toFixed(2)}`;
const escapeText = (t) =>
  String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function renderCart() {
  const cart = getCart();
  emptyEl.hidden = cart.length > 0;
  layoutEl.hidden = cart.length === 0;

  listEl.innerHTML = cart
    .map((item) => {
      const title = escapeText(item.title);
      return `
      <li class="cart-item" data-id="${Number(item.id)}">
        <img src="${escapeText(item.image)}" alt="">
        <div>
          <h2><a href="product-detail.html?id=${Number(item.id)}">${title}</a></h2>
          <p>${money(item.price)} each</p>
          <div class="qty">
            <button data-action="dec" aria-label="Decrease quantity of ${title}">−</button>
            <span>${item.quantity}</span>
            <button data-action="inc" aria-label="Increase quantity of ${title}">+</button>
          </div>
        </div>
        <div class="cart-item-end">
          <strong>${money(item.price * item.quantity)}</strong>
          <button class="link-btn" data-action="remove">Remove</button>
        </div>
      </li>`;
    })
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cart-subtotal").textContent = money(total);
}

listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  const id = Number(btn.closest(".cart-item").dataset.id);
  const action = btn.dataset.action;
  let cart = getCart();
  const item = cart.find((i) => Number(i.id) === id);
  if (!item) return;

  if (action === "inc") item.quantity += 1;
  if (action === "dec") item.quantity = Math.max(1, item.quantity - 1);
  if (action === "remove") cart = cart.filter((i) => i !== item);

  saveCart(cart);
  renderCart();
  listEl.querySelector(`[data-id="${id}"] [data-action="${action}"]`)?.focus();
});

document.getElementById("cart-clear").addEventListener("click", () => {
  saveCart([]);
  renderCart();
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  document.getElementById("checkout-note").textContent = "Checkout is not available yet.";
});

window.addEventListener("storage", renderCart);
window.addEventListener("pageshow", renderCart);
renderCart();
