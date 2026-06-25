// === PANIER ===
function getCart() {
  try { return JSON.parse(localStorage.getItem('melo_cart') || '[]'); }
  catch { return []; }
}

function saveCart(cart) {
  localStorage.setItem('melo_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  let cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
  updateCartBadge();
}

function removeFromCart(productId) {
  let cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

// === TOAST ===
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

// === CARD PRODUIT ===
function productCard(p) {
  const stars = '★'.repeat(p.rating) + '☆'.repeat(5 - p.rating);
  const badge = p.badge
    ? <span class="card-badge badge-${p.badge === 'Nouveau' ? 'new' : p.badge === 'Promo' ? 'promo' : 'pop'}">${p.badge}</span>
    : '';
  const catLabels = {
    guitare: 'Guitare & Basse',
    piano: 'Piano & Clavier',
    batterie: 'Batterie',
    studio: 'Studio & Son',
    vent: 'Instruments à vent'
  };
  return `
    <a class="product-card" href="produit.html?id=${p.id}">
      <div class="card-img" style="background:${p.color}">
        <span class="card-img-icon">${p.emoji}</span>
        ${badge}
      </div>
      <div class="card-body">
        <div class="card-category">${catLabels[p.category] || p.category}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-desc">${p.desc}</div>
        <div class="card-stars">${stars}</div>
        <div class="card-footer">
          <div class="card-price">${p.price.toLocaleString('fr-FR')} <span>FCFA</span></div>
          <button class="card-add" onclick="event.preventDefault(); event.stopPropagation(); addToCart(${p.id}); showToast('${p.name.substring(0,20)}... ajouté ✓')">
            <i class="fa-solid fa-cart-plus"></i>
          </button>
        </div>
      </div>
    </a>
  `;
}