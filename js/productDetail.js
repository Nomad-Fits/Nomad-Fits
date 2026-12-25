// Nomad Fits - Product Detail

document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const statusEl = document.getElementById("detail-status");
    const sectionEl = document.getElementById("product-detail");
    const badgeEl = document.getElementById("detail-badge");
    const imgEl = document.getElementById("detail-image");
    const categoryEl = document.getElementById("detail-category");
    const titleEl = document.getElementById("detail-title");
    const priceEl = document.getElementById("detail-price");
    const ratingEl = document.getElementById("detail-rating");
    const descEl = document.getElementById("detail-description");
    const qtyDecBtn = document.getElementById("qty-decrease");
    const qtyIncBtn = document.getElementById("qty-increase");
    const qtyValueEl = document.getElementById("qty-value");
    const addBtn = document.getElementById("detail-add-to-cart");
    const feedbackEl = document.getElementById("cart-feedback");

    if (!statusEl || !sectionEl) return;

    if (!productId) {
        statusEl.textContent = "ID-ga product-ga lama helin.";
        return;
    }

    let currentProduct = null;
    let quantity = 1;

    function resolveImage(product) {
        if (Array.isArray(product.images) && product.images.length > 0) {
            return product.images[0];
        }
        return product.image || "";
    }

    function resolveCategory(product) {
        if (typeof product.category === "string") return product.category;
        return product.category?.name || "Collection";
    }

    function addToCartStorage(product, qty) {
        if (typeof window.addToCart === "function") {
            window.addToCart(product, qty);
            return;
        }

        const key = "nomad_fits_cart";
        const cart = JSON.parse(localStorage.getItem(key) || "[]");
        const existing = cart.find((item) => Number(item.id) === Number(product.id));

        if (existing) {
            existing.quantity += qty;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: Number(product.price) || 0,
                image: resolveImage(product),
                quantity: qty,
            });
        }

        localStorage.setItem(key, JSON.stringify(cart));
        window.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }));
    }

    try {
        if (typeof getProductById === "function") {
            currentProduct = await getProductById(productId);
        } else if (typeof getAllProducts === "function") {
            const all = await getAllProducts();
            currentProduct = all.find((item) => String(item.id) === String(productId));
        } else {
            throw new Error("api.js functions not found.");
        }

        if (!currentProduct) {
            statusEl.textContent = "Product is not found.";
            return;
        }

        const imageUrl = resolveImage(currentProduct);
        const category = resolveCategory(currentProduct);
        const price = Number(currentProduct.price) || 0;
        const rating = currentProduct.rating?.rate ?? "4.5";
        const count = currentProduct.rating?.count ?? 0;

        document.title = `${currentProduct.title} — Nomad Fits`;
        if (imgEl) {
            imgEl.src = imageUrl;
            imgEl.alt = currentProduct.title;
        }
        if (categoryEl) categoryEl.textContent = category;
        if (titleEl) titleEl.textContent = currentProduct.title;
        if (priceEl) priceEl.textContent = `$${price.toFixed(2)}`;
        if (ratingEl) ratingEl.textContent = count ? `★ ${rating} (${count})` : `★ ${rating}`;
        if (descEl) descEl.textContent = currentProduct.description || "";

        if (badgeEl) {
            badgeEl.classList.toggle("hidden", !(price < 50));
        }

        statusEl.classList.add("hidden");
        sectionEl.classList.remove("hidden");
    } catch (error) {
        console.error("Detail load error:", error);
        statusEl.textContent = `Cilad ayaa dhacday: ${error.message || "ma la soo rari karo."}`;
    }

    qtyDecBtn?.addEventListener("click", () => {
        if (quantity > 1) {
            quantity -= 1;
            if (qtyValueEl) qtyValueEl.textContent = String(quantity);
        }
    });

    qtyIncBtn?.addEventListener("click", () => {
        quantity += 1;
        if (qtyValueEl) qtyValueEl.textContent = String(quantity);
    });

    addBtn?.addEventListener("click", () => {
        if (!currentProduct) return;
        addToCartStorage(currentProduct, quantity);
        if (feedbackEl) {
            feedbackEl.textContent = `Added to cart (${quantity}x).`;
        }
    });
});
