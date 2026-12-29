// Nomad Fits - Cart Items

const CART_KEY = "nomad_fits_cart";

function getCart() {
  try {
    const cart = JSON.parse(localStorage.getItem(CART_KEY));
    return Array.isArray(cart) ? cart : [];
  } catch {
    return [];
  }
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, qty = 1) {
  if (!product) return;
  const cart = getCart();
  const existing = cart.find((item) => Number(item.id) === Number(product.id));
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: Number(product.price) || 0,
      image: product.image || product.images?.[0] || "",
      quantity: qty,
    });
  }
  saveCart(cart);
}

updateCartCount();
// Cusbooneysii tirada haddii tab kale wax laga beddelo, ama "Back" la riixo
window.addEventListener("storage", updateCartCount);
window.addEventListener("pageshow", updateCartCount);
