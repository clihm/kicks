/* ==========================================================
   KICKS — Shared header & footer
   Call renderHeader() / renderFooter() with a target selector
   ========================================================== */

function renderHeader(activePage = "") {
  const el = document.getElementById("site-header");
  if (!el) return;

  el.innerHTML = `
    <div class="topbar">
      <p>Free shipping on orders over $120 · Easy 30-day returns</p>
    </div>
    <div class="navbar">
      <div class="navbar__inner">
        <button class="navbar__burger" id="navBurger" aria-label="Open menu" aria-expanded="false">
          <span></span><span></span><span></span>
        </button>

        <a href="index.html" class="navbar__logo">
          <span class="navbar__logo-mark">KICKS</span>
        </a>

        <nav class="navbar__links" id="navLinks">
          <a href="shop.html" class="${activePage === 'shop' ? 'is-active' : ''}">Shop</a>
          <a href="shop.html?tag=New%20Drop" class="${activePage === 'new' ? 'is-active' : ''}">New Drops</a>
          <a href="shop.html?tag=Sale" class="${activePage === 'sale' ? 'is-active' : ''}">Sale</a>
          <a href="profile.html" class="${activePage === 'profile' ? 'is-active' : ''}">Profile</a>
        </nav>

        <div class="navbar__actions">
          <button class="icon-btn" id="searchToggle" aria-label="Search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </button>
          <a href="profile.html" class="icon-btn" aria-label="Profile">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/><path d="M4 20c0-4 3.5-6 8-6s8 2 8 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
          </a>
          <a href="cart.html" class="icon-btn cart-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 8h13l-1.5 9.5a2 2 0 0 1-2 1.7H8.9a2 2 0 0 1-2-1.7L5.5 5.5A1.5 1.5 0 0 0 4 4H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="21" r="1.4" fill="currentColor"/><circle cx="18" cy="21" r="1.4" fill="currentColor"/></svg>
            <span class="cart-badge" data-cart-badge>0</span>
          </a>
        </div>
      </div>

      <div class="search-panel" id="searchPanel">
        <input type="text" placeholder="Search Northline, Fieldhouse, Ridgeback…" id="searchInput" />
      </div>
    </div>
  `;

  const burger = document.getElementById("navBurger");
  const links = document.getElementById("navLinks");
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    burger.classList.toggle("is-open");
  });

  const searchToggle = document.getElementById("searchToggle");
  const searchPanel = document.getElementById("searchPanel");
  searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("is-open");
    if (searchPanel.classList.contains("is-open")) {
      document.getElementById("searchInput").focus();
    }
  });

  document.getElementById("searchInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      window.location.href = `shop.html?q=${encodeURIComponent(e.target.value.trim())}`;
    }
  });

  updateCartBadge();
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;

  el.innerHTML = `
    <div class="footer__top">
      <div class="footer__brand">
        <span class="navbar__logo-mark">KICKS</span>
        <p>Shoes for the pavement, the court, and everywhere between.</p>
        <div class="barcode" aria-hidden="true"></div>
      </div>

      <div class="footer__col">
        <h4>Shop</h4>
        <a href="shop.html">All Shoes</a>
        <a href="shop.html?category=running">Running</a>
        <a href="shop.html?category=basketball">Basketball</a>
        <a href="shop.html?category=lifestyle">Lifestyle</a>
      </div>

      <div class="footer__col">
        <h4>Help</h4>
        <a href="#">Shipping &amp; Returns</a>
        <a href="#">Size Guide</a>
        <a href="#">Track Order</a>
        <a href="#">Contact Us</a>
      </div>

      <div class="footer__col">
        <h4>Stay in the loop</h4>
        <p>Get restock alerts before they sell out.</p>
        <form class="footer__form" onsubmit="event.preventDefault(); this.reset(); alert('You\\'re on the list.');">
          <input type="email" placeholder="you@email.com" required />
          <button type="submit" aria-label="Subscribe">→</button>
        </form>
      </div>
    </div>
    <div class="footer__bottom">
      <p>© 2026 Kicks. Built for demo purposes.</p>
      <p>SKU-verified · Est. Lagos</p>
    </div>
  `;
}

function productCardHTML(p) {
  const tagHTML = p.tag
    ? `<span class="product-card__tag product-card__tag--${p.tag.toLowerCase().replace(" ", "-")}">${p.tag}</span>`
    : "";
  return `
    <a class="product-card" href="product.html?id=${p.id}">
      <div class="product-card__img">
        <img src="${p.images[0]}" alt="${p.name} by ${p.brand}" loading="lazy" />
        ${tagHTML}
      </div>
      <div class="product-card__body">
        <p class="product-card__brand">${p.brand}</p>
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__colorway">${p.colorway}</p>
        <p class="product-card__price">${formatPrice(p.price)}</p>
      </div>
    </a>
  `;
}
