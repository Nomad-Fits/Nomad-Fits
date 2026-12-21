document.addEventListener("DOMContentLoaded", async () => {
    const MAX_PRODUCTS = 8; // 4 safka hore + 4 safka hoose

    const grid = document.getElementById("products-grid");
    const statusEl = document.getElementById("status-message");
    const categoryFilter = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort-select");

    if (!grid) return;

    let allProducts = [];
    let selectedCategory = "all";
    let selectedSort = "default";

    function getCategoryName(product) {
        if (typeof product.category === "string") return product.category;
        return product.category?.name || "Other";
    }

    function getImageUrl(product) {
        if (Array.isArray(product.images) && product.images.length > 0) {
            return product.images[0];
        }
        return product.image || "";
    }

    function populateCategories(products) {
        if (!categoryFilter) return;

        const categories = [...new Set(products.map(getCategoryName).filter(Boolean))];
        categoryFilter.innerHTML = `<option value="all">All Categories</option>`;

        categories.forEach((cat) => {
            const option = document.createElement("option");
            option.value = cat;
            option.textContent = cat;
            categoryFilter.appendChild(option);
        });
    }

    function renderProducts() {
        let filtered = [...allProducts];

        if (selectedCategory !== "all") {
            filtered = filtered.filter((item) => getCategoryName(item) === selectedCategory);
        }

        if (selectedSort === "price-asc") {
            filtered.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (selectedSort === "price-desc") {
            filtered.sort((a, b) => Number(b.price) - Number(a.price));
        }

        // Xaddid 8 alaabood (4 kore + 4 hoose)
        const visibleProducts = filtered.slice(0, MAX_PRODUCTS);

        if (visibleProducts.length === 0) {
            grid.innerHTML = "";
            if (statusEl) statusEl.textContent = "Alaab lama helin qaybtaan.";
            return;
        }

        if (statusEl) statusEl.textContent = "";

        grid.innerHTML = visibleProducts.map((product) => {
            const isSale = Number(product.price) < 50;
            const badge = isSale ? `<span class="sale-badge">SALE</span>` : "";
            const category = getCategoryName(product);
            const rating = product.rating?.rate ?? "4.5";

            return `
                <a href="product-detail.html?id=${product.id}" class="product-card">
                    ${badge}
                    <div class="product-image-wrap">
                        <img src="${getImageUrl(product)}" alt="${product.title}" loading="lazy">
                    </div>
                    <div class="product-info">
                        <span class="product-category">${category}</span>
                        <h3 class="product-title">${product.title}</h3>
                        <div class="product-meta">
                            <span class="product-price">$${Number(product.price).toFixed(2)}</span>
                            <span class="product-rating">★ ${rating}</span>
                        </div>
                    </div>
                </a>
            `;
        }).join("");
    }

    if (statusEl) statusEl.textContent = "Loading products...";

    try {
        allProducts = await getAllProducts();
        populateCategories(allProducts);
        renderProducts();
    } catch (error) {
        console.error("Products render error:", error);
        if (statusEl) statusEl.textContent = "Ma suuragelin in la soo fetchh gaereyo  alaabta hadda.";
    }

    categoryFilter?.addEventListener("change", (e) => {
        selectedCategory = e.target.value;
        renderProducts();
    });

    sortSelect?.addEventListener("change", (e) => {
        selectedSort = e.target.value;
        renderProducts();
    });
});
