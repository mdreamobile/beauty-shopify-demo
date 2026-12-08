// ==========================================================================
// LUMIÈRE BOTANICALS — Shopify Demo Storefront Logic
// ==========================================================================

const PRODUCTS = [
  {
    id: 1,
    title: "Velvet Chamomile Milk Cleanser",
    subtitle: "Soothing pH-Balanced Gel-to-Milk Wash",
    category: "cleansers",
    price: 34.00,
    rating: "4.9",
    reviews: 412,
    badge: "Bestseller",
    size: "120 ml / 4.0 fl. oz.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
    description: "A cushiony botanical milk cleanser infused with organic chamomile flower, oat lipids, and calendula to dissolve makeup without stripping moisture.",
    keyIngredients: "Chamomile Extract, Colloidal Oat, Plant Squalane"
  },
  {
    id: 2,
    title: "Golden Nectar Vitamin C Serum",
    subtitle: "15% THD Ascorbate + Ferulic Radiance Elixir",
    category: "serums",
    price: 58.00,
    rating: "4.9",
    reviews: 689,
    badge: "Award Winner",
    size: "30 ml / 1.0 fl. oz.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    description: "Oil-soluble stabilized Vitamin C paired with ferulic acid and sea buckthorn to visibly brighten dark spots and boost collagen firmness.",
    keyIngredients: "15% THD Vitamin C, Ferulic Acid, Sea Buckthorn"
  },
  {
    id: 3,
    title: "Ceramide Cloud Barrier Cream",
    subtitle: "Whipped 5-Ceramide + Squalane Moisturizer",
    category: "moisturizers",
    price: 48.00,
    rating: "4.8",
    reviews: 530,
    badge: "Barrier Hero",
    size: "50 ml / 1.7 fl. oz.",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=800&q=80",
    description: "Rich yet weightless cloud cream engineered with skin-identical ceramides and ectoin to seal in hydration for 72 hours.",
    keyIngredients: "Ceramides NP/AP/EOP, Sugarcane Squalane, Ectoin"
  },
  {
    id: 4,
    title: "Midnight Bakuchiol Renewal Oil",
    subtitle: "1% Plant-Based Retinol Alternative",
    category: "serums",
    price: 62.00,
    rating: "4.9",
    reviews: 318,
    badge: "Clean Retinol",
    size: "30 ml / 1.0 fl. oz.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
    description: "Cold-pressed babchi seed bakuchiol blended with blue tansy and rosehip oil to smooth fine lines overnight with zero irritation.",
    keyIngredients: "1% Sytenol® A Bakuchiol, Blue Tansy, Rosehip"
  },
  {
    id: 5,
    title: "Rosewater & Hyaluronic Mist",
    subtitle: "Multi-Molecular Hydrating Essence Toner",
    category: "cleansers",
    price: 30.00,
    rating: "4.7",
    reviews: 274,
    badge: "",
    size: "100 ml / 3.4 fl. oz.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=80",
    description: "Micro-atomized Damask rose hydrosol enriched with 3 weights of hyaluronic acid and panthenol to plump dehydrated skin on contact.",
    keyIngredients: "Damask Rose Hydrosol, Hyaluronic Acid, Panthenol B5"
  },
  {
    id: 6,
    title: "Matcha & Willow Bark Clarifying Gel",
    subtitle: "Pore-Refining Water Cream",
    category: "moisturizers",
    price: 44.00,
    rating: "4.8",
    reviews: 215,
    badge: "Oily / Combo",
    size: "50 ml / 1.7 fl. oz.",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?auto=format&fit=crop&w=800&q=80",
    description: "Cooling antioxidant water gel with ceremonial Uji matcha and natural BHA willow bark to balance excess sebum without drying.",
    keyIngredients: "Uji Matcha, White Willow Bark, Niacinamide 5%"
  },
  {
    id: 7,
    title: "The Complete Glass-Skin Ritual Set",
    subtitle: "Full-Size Cleanser, Serum & Barrier Cream",
    category: "sets",
    price: 118.00,
    rating: "5.0",
    reviews: 194,
    badge: "Save 16%",
    size: "3 Full-Size Products",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80",
    description: "Our signature 3-step daily routine housed in a keepsake linen box. Designed to cleanse, brighten, and fortify your moisture barrier.",
    keyIngredients: "Full 3-Step Routine ($140 Value)"
  },
  {
    id: 8,
    title: "Peptide Eye & Lip Contour Balm",
    subtitle: "Firming Botanical Complex",
    category: "serums",
    price: 42.00,
    rating: "4.8",
    reviews: 162,
    badge: "New",
    size: "15 ml / 0.5 fl. oz.",
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=800&q=80",
    description: "Silky botanical balm powered by tri-peptides and caffeine to depuff tired under-eyes and deeply nourish delicate lip contours.",
    keyIngredients: "Tri-Peptide Complex, Green Coffee Caffeine, Shea"
  }
];

// State
let cart = JSON.parse(localStorage.getItem("lumiere_demo_cart")) || [];
let activeCategory = "all";
let searchQuery = "";

const FREE_SHIPPING_THRESHOLD = 65.00;

// DOM Elements
const productGrid = document.getElementById("productGrid");
const categoryFilters = document.getElementById("categoryFilters");
const cartBadge = document.getElementById("cartBadge");
const drawerItemCount = document.getElementById("drawerItemCount");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotal = document.getElementById("cartSubtotal");
const shippingText = document.getElementById("shippingText");
const shippingProgressFill = document.getElementById("shippingProgressFill");

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupEventListeners();
});

function renderProducts() {
  const filtered = PRODUCTS.filter((product) => {
    const matchesCat = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.keyIngredients.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color: var(--text-muted); padding: 40px 0;">No products found matching your search.</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <button class="quick-view-btn" onclick="openQuickView(${p.id})">Quick View</button>
        </div>
        <div class="product-info">
          <span class="product-subtitle">${p.subtitle}</span>
          <h3 class="product-title">${p.title}</h3>
          <div class="product-rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveAndRefreshCart();
  openCartDrawer();
}

function updateItemQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveAndRefreshCart();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveAndRefreshCart();
}

function saveAndRefreshCart() {
  localStorage.setItem("lumiere_demo_cart", JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartBadge.textContent = totalItems;
  drawerItemCount.textContent = totalItems;
  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;

  // Free shipping meter
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  shippingProgressFill.style.width = `${pct}%`;

  if (remaining === 0) {
    shippingText.innerHTML = `🎉 You unlocked <strong>FREE Express Shipping!</strong>`;
  } else {
    shippingText.innerHTML = `Add <strong>$${remaining.toFixed(2)}</strong> more for FREE Express Shipping`;
  }

  // Cart Items HTML
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <p style="font-size: 1.05rem; margin-bottom: 12px;">Your skincare bag is currently empty.</p>
        <button class="btn btn-primary" onclick="closeCartDrawer()">Explore Bestsellers</button>
      </div>
    `;
    document.getElementById("cartDrawerFooter").style.display = "none";
  } else {
    document.getElementById("cartDrawerFooter").style.display = "block";
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div class="cart-item-details">
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
            <div>
              <div class="qty-controls">
                <button onclick="updateItemQty(${item.id}, -1)">−</button>
                <span>${item.qty}</span>
                <button onclick="updateItemQty(${item.id}, 1)">+</button>
              </div>
              <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }
}

function openCartDrawer() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("open");
}

function closeCartDrawer() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("open");
}

function openQuickView(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  const modalBody = document.getElementById("modalBody");
  modalBody.innerHTML = `
    <div class="modal-grid">
      <img src="${p.image}" alt="${p.title}" />
      <div>
        <span class="eyebrow">${p.size}</span>
        <h2 style="font-family: var(--font-serif); font-size: 2rem; margin-bottom: 6px;">${p.title}</h2>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 12px;">${p.subtitle}</p>
        <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 16px;">$${p.price.toFixed(2)}</div>
        <p style="font-size: 0.92rem; margin-bottom: 18px; line-height: 1.65;">${p.description}</p>
        <div style="background: var(--bg-warm); padding: 12px; border-radius: 4px; font-size: 0.82rem; margin-bottom: 22px;">
          <strong>Key Botanicals:</strong> ${p.keyIngredients}
        </div>
        <button class="btn btn-primary btn-full" onclick="addToCart(${p.id}); closeQuickView();">Add to Bag — $${p.price.toFixed(2)}</button>
      </div>
    </div>
  `;

  document.getElementById("productModalBackdrop").classList.add("open");
}

function closeQuickView() {
  document.getElementById("productModalBackdrop").classList.remove("open");
}

function setupEventListeners() {
  // Category filter buttons
  categoryFilters.addEventListener("click", (e) => {
    if (e.target.classList.contains("filter-pill")) {
      document.querySelectorAll(".filter-pill").forEach((btn) => btn.classList.remove("active"));
      e.target.classList.add("active");
      activeCategory = e.target.dataset.category;
      renderProducts();
    }
  });

  // Routine step quick adds
  document.querySelectorAll(".quick-add-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.dataset.id));
    });
  });

  // Cart drawer open/close
  document.getElementById("cartTriggerBtn").addEventListener("click", openCartDrawer);
  document.getElementById("closeCartBtn").addEventListener("click", closeCartDrawer);
  document.getElementById("cartBackdrop").addEventListener("click", closeCartDrawer);

  // Quick view modal close
  document.getElementById("closeModalBtn").addEventListener("click", closeQuickView);
  document.getElementById("productModalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "productModalBackdrop") closeQuickView();
  });

  // Search toggle
  const searchOverlay = document.getElementById("searchOverlay");
  const searchInput = document.getElementById("searchInput");

  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    searchOverlay.classList.toggle("active");
    if (searchOverlay.classList.contains("active")) searchInput.focus();
  });

  document.getElementById("searchCloseBtn").addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    searchInput.value = "";
    searchQuery = "";
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  // Mobile Menu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });

  // Newsletter form
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("newsletterMsg").textContent = "Welcome to Lumière! Use code GLOW15 at checkout for 15% off.";
    e.target.reset();
  });

  // Demo Checkout flow
  document.getElementById("checkoutBtn").addEventListener("click", () => {
    closeCartDrawer();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsList = cart.map((i) => `<div>• ${i.qty}x ${i.title} ($${(i.price * i.qty).toFixed(2)})</div>`).join("");
    document.getElementById("demoOrderSummary").innerHTML = `
      <strong>Simulated Order Summary:</strong>
      <div style="margin: 8px 0;">${itemsList}</div>
      <div style="border-top: 1px solid #ddd; padding-top: 8px; margin-top: 8px;">
        <strong>Total Paid: $${subtotal.toFixed(2)}</strong> (${subtotal >= FREE_SHIPPING_THRESHOLD ? "FREE Shipping" : "+ Standard Shipping"})
      </div>
    `;
    document.getElementById("checkoutModalBackdrop").classList.add("open");
    cart = [];
    saveAndRefreshCart();
  });

  document.getElementById("closeCheckoutModalBtn").addEventListener("click", () => {
    document.getElementById("checkoutModalBackdrop").classList.remove("open");
  });

  document.getElementById("continueShoppingBtn").addEventListener("click", () => {
    document.getElementById("checkoutModalBackdrop").classList.remove("open");
  });
}
