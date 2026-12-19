const CART_KEY = "mato_store_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cart-count");
  if (badge) {
    badge.textContent = totalQty;
  }
}

function addToCart(productId, size) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === productId && item.size === size
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
      qty: 1
    });
  }

  saveCart(cart);
}

function createProductCard(product) {
  const card = document.createElement("a");
  card.href = `mahsulot.html?id=${encodeURIComponent(product.id)}`;
  card.className = "product-card";
  card.innerHTML = `
    <div class="product-thumb">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <h3 class="product-title">${product.name}</h3>
    <p class="product-meta">${product.color} · ${product.categoryLabel}</p>
    <p class="product-price">${formatPrice(product.price)}</p>
  `;
  return card;
}

function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  initMobileMenu();
});
